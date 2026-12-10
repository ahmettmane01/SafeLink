import React from 'react';
import {Pressable, StatusBar, StyleSheet, Text, View} from 'react-native';
import Flag from '../components/Flag';
import Glass from '../components/Glass';
import Icon from '../components/Icon';
import Logo from '../components/Logo';
import {countryByCode} from '../data/countries';
import type {ServerKind} from '../hooks/useVpn';
import {colors} from '../theme';
import type {Stats, Status} from '../types';
import {formatBytes, formatDuration} from '../utils/format';

interface Props {
  status: Status;
  country: string;
  seconds: number;
  stats: Stats;
  kind: ServerKind;
  onToggle: () => void;
  onOpenServers: () => void;
}

const LABEL: Record<Status, string> = {
  disconnected: 'Not protected',
  connecting: 'Connecting…',
  connected: 'Protected',
  disconnecting: 'Disconnecting…',
};

function palette(status: Status) {
  switch (status) {
    case 'connected':
      return {main: colors.green, soft: 'rgba(52,211,153,0.22)'};
    case 'connecting':
    case 'disconnecting':
      return {main: colors.amber, soft: 'rgba(251,191,36,0.2)'};
    default:
      return {main: '#A78BFA', soft: 'rgba(124,58,237,0.28)'};
  }
}

export default function HomeScreen({
  status,
  country,
  seconds,
  stats,
  kind,
  onToggle,
  onOpenServers,
}: Props) {
  const c = countryByCode(country);
  const p = palette(status);
  const busy = status === 'connecting' || status === 'disconnecting';
  const on = status === 'connected';

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Logo size={42} />
        <View style={styles.headerText}>
          <Text style={styles.brand}>SafeLink</Text>
          <Text style={styles.sub}>Private. Secure. Everywhere.</Text>
        </View>
        <Glass radius={16} tint={on ? 'rgba(52,211,153,0.15)' : undefined}>
          <View style={styles.chip}>
            <View style={[styles.dot, {backgroundColor: p.main}]} />
            <Text style={styles.chipText}>{LABEL[status]}</Text>
          </View>
        </Glass>
      </View>

      <View style={styles.center}>
        <View style={[styles.ringOuter, {borderColor: p.soft}]}>
          <View style={[styles.ringMid, {borderColor: p.soft}]}>
            <Pressable
              onPress={onToggle}
              disabled={busy}
              accessibilityRole="button"
              accessibilityLabel={on ? 'Disconnect' : 'Connect'}>
              <Glass radius={80} strong tint={p.soft} style={styles.button}>
                <View style={styles.buttonInner}>
                  <Icon name="power" size={54} color={p.main} strokeWidth={2.2} />
                </View>
              </Glass>
            </Pressable>
          </View>
        </View>
        <Text style={[styles.state, {color: p.main}]}>
          {on ? 'Tap to disconnect' : busy ? 'Please wait' : 'Tap to connect'}
        </Text>
        <Text style={styles.timer}>{formatDuration(on ? seconds : 0)}</Text>
      </View>

      <Pressable onPress={onOpenServers} accessibilityRole="button">
        <Glass radius={24}>
          <View style={styles.country}>
            {c ? <Flag code={c.code} size={46} /> : null}
            <View style={styles.countryText}>
              <Text style={styles.countryLabel}>Selected location</Text>
              <Text style={styles.countryName}>{c?.name ?? country}</Text>
              <Text
                style={[
                  styles.kind,
                  {color: kind === 'none' ? colors.amber : colors.green},
                ]}>
                {kind === 'dedicated'
                  ? 'Dedicated server'
                  : kind === 'default'
                  ? 'Shared default server'
                  : 'No server yet — add one in Settings'}
              </Text>
            </View>
            <Icon name="chevron" size={22} color={colors.textDim} />
          </View>
        </Glass>
      </Pressable>

      <View style={styles.statsRow}>
        <Glass radius={22} style={styles.stat}>
          <View style={styles.statInner}>
            <View style={styles.statHead}>
              <Icon name="down" size={16} color={colors.cyan} />
              <Text style={styles.statLabel}>Downloaded</Text>
            </View>
            <Text style={styles.statValue}>{formatBytes(stats.rx)}</Text>
          </View>
        </Glass>
        <Glass radius={22} style={styles.stat}>
          <View style={styles.statInner}>
            <View style={styles.statHead}>
              <Icon name="up" size={16} color={colors.pink} />
              <Text style={styles.statLabel}>Uploaded</Text>
            </View>
            <Text style={styles.statValue}>{formatBytes(stats.tx)}</Text>
          </View>
        </Glass>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingTop: (StatusBar.currentHeight ?? 24) + 12,
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  header: {flexDirection: 'row', alignItems: 'center', gap: 12},
  headerText: {flex: 1},
  brand: {color: '#fff', fontSize: 20, fontWeight: '700'},
  sub: {color: colors.textFaint, fontSize: 12, marginTop: 1},
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  dot: {width: 8, height: 8, borderRadius: 4},
  chipText: {color: '#fff', fontSize: 12, fontWeight: '600'},
  center: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  ringOuter: {
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  ringMid: {
    width: 204,
    height: 204,
    borderRadius: 102,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  button: {width: 160, height: 160},
  buttonInner: {
    width: 160,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
  },
  state: {marginTop: 18, fontSize: 15, fontWeight: '600'},
  timer: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '300',
    letterSpacing: 2,
    marginTop: 4,
  },
  country: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
  },
  countryText: {flex: 1},
  countryLabel: {color: colors.textFaint, fontSize: 12},
  countryName: {color: '#fff', fontSize: 18, fontWeight: '700', marginTop: 1},
  kind: {fontSize: 12, marginTop: 2},
  statsRow: {flexDirection: 'row', gap: 12, marginTop: 12},
  stat: {flex: 1},
  statInner: {padding: 14},
  statHead: {flexDirection: 'row', alignItems: 'center', gap: 6},
  statLabel: {color: colors.textFaint, fontSize: 12},
  statValue: {color: '#fff', fontSize: 20, fontWeight: '700', marginTop: 6},
});
