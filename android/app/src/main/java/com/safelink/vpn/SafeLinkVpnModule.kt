package com.safelink.vpn

import android.app.Activity
import android.content.Intent
import android.net.VpnService
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.BaseActivityEventListener
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.wireguard.android.backend.GoBackend
import com.wireguard.android.backend.Tunnel
import com.wireguard.config.Config
import java.io.ByteArrayInputStream

/**
 * Real system-wide VPN: Android VpnService + WireGuard (GoBackend).
 * Every app on the phone is routed through the tunnel while it is UP.
 */
class SafeLinkVpnModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

  companion object {
    private const val REQ_VPN = 7421
    private const val EVENT = "SafeLinkState"
  }

  private var backend: GoBackend? = null
  private var pendingPermission: Promise? = null

  @Volatile private var isUp = false

  private val tunnel =
      object : Tunnel {
        override fun getName(): String = "safelink"

        override fun onStateChange(newState: Tunnel.State) {
          isUp = newState == Tunnel.State.UP
          emit(if (isUp) "UP" else "DOWN")
        }
      }

  private val activityListener =
      object : BaseActivityEventListener() {
        override fun onActivityResult(
            activity: Activity,
            requestCode: Int,
            resultCode: Int,
            data: Intent?
        ) {
          if (requestCode == REQ_VPN) {
            pendingPermission?.resolve(resultCode == Activity.RESULT_OK)
            pendingPermission = null
          }
        }
      }

  init {
    reactContext.addActivityEventListener(activityListener)
  }

  override fun getName(): String = "SafeLinkVpn"

  private fun backend(): GoBackend {
    val existing = backend
    if (existing != null) return existing
    val created = GoBackend(reactContext.applicationContext)
    backend = created
    return created
  }

  private fun emit(state: String) {
    if (reactContext.hasActiveReactInstance()) {
      reactContext
          .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
          .emit(EVENT, state)
    }
  }

  @ReactMethod
  fun prepare(promise: Promise) {
    val activity = currentActivity
    if (activity == null) {
      promise.reject("NO_ACTIVITY", "App is not in the foreground.")
      return
    }
    val intent = VpnService.prepare(activity)
    if (intent == null) {
      promise.resolve(true)
      return
    }
    pendingPermission = promise
    activity.startActivityForResult(intent, REQ_VPN)
  }

  @ReactMethod
  fun connect(wgConfig: String, promise: Promise) {
    Thread {
          try {
            val config =
                Config.parse(ByteArrayInputStream(wgConfig.toByteArray(Charsets.UTF_8)))
            backend().setState(tunnel, Tunnel.State.UP, config)
            isUp = true
            promise.resolve(true)
          } catch (e: Exception) {
            promise.reject("CONNECT_FAILED", e.message ?: "Couldn't connect.", e)
          }
        }
        .start()
  }

  @ReactMethod
  fun disconnect(promise: Promise) {
    Thread {
          try {
            backend().setState(tunnel, Tunnel.State.DOWN, null)
            isUp = false
            promise.resolve(true)
          } catch (e: Exception) {
            promise.reject("DISCONNECT_FAILED", e.message ?: "Couldn't disconnect.", e)
          }
        }
        .start()
  }

  @ReactMethod
  fun isConnected(promise: Promise) {
    promise.resolve(isUp)
  }

  @ReactMethod
  fun getStats(promise: Promise) {
    try {
      val stats = backend().getStatistics(tunnel)
      val map = Arguments.createMap()
      map.putDouble("rx", stats.totalRx().toDouble())
      map.putDouble("tx", stats.totalTx().toDouble())
      promise.resolve(map)
    } catch (e: Exception) {
      val map = Arguments.createMap()
      map.putDouble("rx", 0.0)
      map.putDouble("tx", 0.0)
      promise.resolve(map)
    }
  }

  @ReactMethod
  fun addListener(eventName: String) {}

  @ReactMethod
  fun removeListeners(count: Int) {}
}
