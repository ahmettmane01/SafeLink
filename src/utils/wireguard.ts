export interface Validation {
  ok: boolean;
  error?: string;
}

/** Light sanity-check of a wg-quick style config before it reaches the native layer. */
export function validateWgConfig(text: string): Validation {
  const t = text.trim();
  if (!t) {
    return {ok: false, error: 'Paste a WireGuard config first.'};
  }
  if (!/\[Interface\]/i.test(t) || !/\[Peer\]/i.test(t)) {
    return {ok: false, error: 'Config needs [Interface] and [Peer] sections.'};
  }
  if (!/^\s*PrivateKey\s*=\s*\S+/im.test(t)) {
    return {ok: false, error: 'Config is missing PrivateKey.'};
  }
  if (!/^\s*PublicKey\s*=\s*\S+/im.test(t)) {
    return {ok: false, error: 'Config is missing the server PublicKey.'};
  }
  if (!/^\s*Endpoint\s*=\s*\S+/im.test(t)) {
    return {ok: false, error: 'Config is missing Endpoint.'};
  }
  if (!/^\s*AllowedIPs\s*=.*0\.0\.0\.0\/0/im.test(t)) {
    return {
      ok: false,
      error: 'AllowedIPs must include 0.0.0.0/0 so every app goes through the VPN.',
    };
  }
  return {ok: true};
}
