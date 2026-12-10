import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {BUNDLED_CONFIGS} from '../config/bundled';
import {COUNTRIES, DEFAULT_COUNTRY, countryByCode} from '../data/countries';
import {vpn} from '../native/vpn';
import {
  loadConfigs,
  loadCountry,
  saveConfigs,
  saveCountry,
} from '../native/storage';
import type {ConfigMap, Stats, Status} from '../types';
import {validateWgConfig} from '../utils/wireguard';

export type ServerKind = 'dedicated' | 'default' | 'none';

export function useVpn(notify: (msg: string) => void) {
  const [status, setStatus] = useState<Status>('disconnected');
  const [country, setCountryState] = useState<string>(DEFAULT_COUNTRY);
  const [saved, setSaved] = useState<ConfigMap>({});
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [stats, setStats] = useState<Stats>({rx: 0, tx: 0});

  const statusRef = useRef<Status>('disconnected');
  const setStatusSafe = useCallback((s: Status) => {
    statusRef.current = s;
    setStatus(s);
  }, []);

  const configs = useMemo<ConfigMap>(
    () => ({...BUNDLED_CONFIGS, ...saved}),
    [saved],
  );

  const kindOf = useCallback(
    (code: string): ServerKind => {
      if (configs[code]) {
        return 'dedicated';
      }
      if (configs['*']) {
        return 'default';
      }
      return 'none';
    },
    [configs],
  );

  // initial load
  useEffect(() => {
    (async () => {
      const [cfg, c] = await Promise.all([loadConfigs(), loadCountry()]);
      setSaved(cfg);
      if (c && countryByCode(c)) {
        setCountryState(c);
      }
      if (await vpn.isConnected()) {
        setStatusSafe('connected');
        setStartedAt(Date.now());
      }
    })();
    const sub = vpn.onState(s => {
      if (s === 'DOWN') {
        setStatusSafe('disconnected');
        setStartedAt(null);
      }
    });
    return () => sub.remove();
  }, [setStatusSafe]);

  // clock + stats while connected
  useEffect(() => {
    if (status !== 'connected') {
      setStats({rx: 0, tx: 0});
      return;
    }
    const t1 = setInterval(() => setNow(Date.now()), 1000);
    const t2 = setInterval(async () => {
      setStats(await vpn.getStats());
    }, 2000);
    return () => {
      clearInterval(t1);
      clearInterval(t2);
    };
  }, [status]);

  const connectTo = useCallback(
    async (code: string) => {
      if (
        statusRef.current === 'connecting' ||
        statusRef.current === 'disconnecting'
      ) {
        return;
      }
      const name = countryByCode(code)?.name ?? code;
      const cfg = configs[code] ?? configs['*'];
      if (!cfg) {
        notify(`No server for ${name}. Add one in Settings.`);
        return;
      }
      const v = validateWgConfig(cfg);
      if (!v.ok) {
        notify(v.error ?? 'Server config is invalid.');
        return;
      }
      try {
        setStatusSafe('connecting');
        const granted = await vpn.prepare();
        if (!granted) {
          setStatusSafe('disconnected');
          notify('VPN permission was denied.');
          return;
        }
        await vpn.connect(cfg);
        setStartedAt(Date.now());
        setNow(Date.now());
        setStatusSafe('connected');
      } catch (e: any) {
        setStatusSafe('disconnected');
        setStartedAt(null);
        notify(e?.message ?? "Couldn't connect. Try again.");
      }
    },
    [configs, notify, setStatusSafe],
  );

  const disconnect = useCallback(async () => {
    if (statusRef.current === 'disconnecting') {
      return;
    }
    try {
      setStatusSafe('disconnecting');
      await vpn.disconnect();
    } catch (e: any) {
      notify(e?.message ?? "Couldn't disconnect.");
    } finally {
      setStatusSafe('disconnected');
      setStartedAt(null);
    }
  }, [notify, setStatusSafe]);

  const toggle = useCallback(() => {
    if (statusRef.current === 'connected') {
      disconnect();
    } else if (statusRef.current === 'disconnected') {
      connectTo(country);
    }
  }, [connectTo, country, disconnect]);

  const selectCountry = useCallback(
    async (code: string) => {
      setCountryState(code);
      saveCountry(code);
      if (statusRef.current === 'connected') {
        await disconnect();
        await connectTo(code);
      }
    },
    [connectTo, disconnect],
  );

  const saveConfig = useCallback(
    async (key: string, text: string): Promise<boolean> => {
      const v = validateWgConfig(text);
      if (!v.ok) {
        notify(v.error ?? 'Invalid config.');
        return false;
      }
      const next = {...saved, [key]: text.trim()};
      setSaved(next);
      await saveConfigs(next);
      return true;
    },
    [notify, saved],
  );

  const removeConfig = useCallback(
    async (key: string) => {
      const next = {...saved};
      delete next[key];
      setSaved(next);
      await saveConfigs(next);
    },
    [saved],
  );

  const seconds = startedAt ? (now - startedAt) / 1000 : 0;

  return {
    status,
    country,
    configs,
    saved,
    stats,
    seconds,
    kindOf,
    toggle,
    selectCountry,
    saveConfig,
    removeConfig,
    countries: COUNTRIES,
  };
}
