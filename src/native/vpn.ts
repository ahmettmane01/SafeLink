import {NativeEventEmitter, NativeModules} from 'react-native';
import type {Stats} from '../types';

interface NativeVpn {
  prepare(): Promise<boolean>;
  connect(config: string): Promise<boolean>;
  disconnect(): Promise<boolean>;
  isConnected(): Promise<boolean>;
  getStats(): Promise<Stats>;
  addListener(event: string): void;
  removeListeners(count: number): void;
}

const native = NativeModules.SafeLinkVpn as NativeVpn | undefined;
const emitter = native ? new NativeEventEmitter(native as any) : null;

function need(): NativeVpn {
  if (!native) {
    throw new Error('VPN module is not available on this build.');
  }
  return native;
}

export const vpn = {
  prepare: () => need().prepare(),
  connect: (config: string) => need().connect(config),
  disconnect: () => need().disconnect(),
  isConnected: async () => (native ? native.isConnected() : false),
  getStats: async (): Promise<Stats> =>
    native ? native.getStats() : {rx: 0, tx: 0},
  onState(cb: (state: 'UP' | 'DOWN') => void) {
    const sub = emitter?.addListener('SafeLinkState', cb);
    return {remove: () => sub?.remove()};
  },
};
