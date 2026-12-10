import type {ConfigMap} from '../types';

/**
 * Optional: bake WireGuard server configs straight into the APK.
 * Key = ISO country code (e.g. "JP", "DE") or "*" for the default server
 * that is used for every country without its own entry.
 *
 * Example:
 *
 * export const BUNDLED_CONFIGS: ConfigMap = {
 *   JP: `[Interface]
 * PrivateKey = <client private key>
 * Address = 10.8.0.2/32
 * DNS = 1.1.1.1
 *
 * [Peer]
 * PublicKey = <server public key>
 * Endpoint = 203.0.113.10:51820
 * AllowedIPs = 0.0.0.0/0, ::/0
 * PersistentKeepalive = 25`,
 * };
 *
 * You can also add servers inside the app (Settings tab) without rebuilding.
 */
export const BUNDLED_CONFIGS: ConfigMap = {};
