# SafeLink VPN (React Native + TypeScript)

Real system-wide VPN. Android `VpnService` + WireGuard (`GoBackend`) in a native Kotlin module,
React Native / TypeScript UI with a static glassmorphism design.

## Important: you need a VPN server
The app is the *client*. Traffic exits from a WireGuard server you own (any VPS).
Without a server config there is nothing to connect to.

1. Create a WireGuard server (Ubuntu VPS: https://github.com/angristan/wireguard-install).
2. Generate a client config (wg-quick format, with `AllowedIPs = 0.0.0.0/0, ::/0`).
3. In the app: Settings -> pick country -> paste config -> Save.
   - "Save for <country>" = dedicated server for that country.
   - "Save as default" = used for every country without its own server.
   Or bake configs in `src/config/bundled.ts` before building.

## Build the APK on GitHub
1. Upload the **contents of this folder** to the root of a new GitHub repo (`.github/` must be at the repo root).
2. Push to `main` (or run the workflow manually: Actions -> Build Android APK -> Run workflow).
3. Download `SafeLink-release-apk` from the run's Artifacts. Unzip, install the APK.

Optional permanent signing key: add repo secrets `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
Without them each build is signed with a fresh temporary key (updating over an older install then needs an uninstall first).

## Local build
Needs Node 18+, JDK 17, Android SDK, Gradle 8.10:
`npm install && cd android && gradle assembleRelease`
