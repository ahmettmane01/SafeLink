import React, {useCallback, useEffect, useRef, useState} from 'react';
import {BackHandler, StatusBar, StyleSheet, View} from 'react-native';
import Background from './src/components/Background';
import BottomNav from './src/components/BottomNav';
import Toast from './src/components/Toast';
import {useVpn} from './src/hooks/useVpn';
import HomeScreen from './src/screens/HomeScreen';
import ServersScreen from './src/screens/ServersScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import {colors} from './src/theme';
import type {Tab} from './src/types';

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [toast, setToast] = useState<string | null>(null);
  const [returnTo, setReturnTo] = useState<Tab>('home');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (timer.current) {
      clearTimeout(timer.current);
    }
    timer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const v = useVpn(notify);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (tab !== 'home') {
        setTab('home');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [tab]);

  const select = useCallback(
    (code: string) => {
      v.selectCountry(code);
      setTab(returnTo);
      setReturnTo('home');
    },
    [v, returnTo],
  );

  return (
    <View style={styles.root}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
      <Background />

      {tab === 'home' && (
        <HomeScreen
          status={v.status}
          country={v.country}
          seconds={v.seconds}
          stats={v.stats}
          kind={v.kindOf(v.country)}
          onToggle={v.toggle}
          onOpenServers={() => {
            setReturnTo('home');
            setTab('servers');
          }}
        />
      )}
      {tab === 'servers' && (
        <ServersScreen
          selected={v.country}
          kindOf={v.kindOf}
          onSelect={select}
        />
      )}
      {tab === 'settings' && (
        <SettingsScreen
          country={v.country}
          saved={v.saved}
          onSave={v.saveConfig}
          onRemove={v.removeConfig}
          onPickCountry={() => {
            setReturnTo('settings');
            setTab('servers');
          }}
          notify={notify}
        />
      )}

      <BottomNav
        tab={tab}
        onChange={t => {
          setReturnTo('home');
          setTab(t);
        }}
      />
      <Toast message={toast} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: colors.bg},
});
