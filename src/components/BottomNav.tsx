import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import type {Tab} from '../types';
import {colors} from '../theme';
import Glass from './Glass';
import Icon, {IconName} from './Icon';

const ITEMS: {key: Tab; label: string; icon: IconName}[] = [
  {key: 'home', label: 'Home', icon: 'home'},
  {key: 'servers', label: 'Locations', icon: 'globe'},
  {key: 'settings', label: 'Settings', icon: 'sliders'},
];

export default function BottomNav({
  tab,
  onChange,
}: {
  tab: Tab;
  onChange: (t: Tab) => void;
}) {
  return (
    <View style={styles.outer} pointerEvents="box-none">
      <Glass radius={30} strong style={styles.bar}>
        <View style={styles.row}>
          {ITEMS.map(it => {
            const active = it.key === tab;
            return (
              <Pressable
                key={it.key}
                onPress={() => onChange(it.key)}
                style={styles.item}
                accessibilityRole="button"
                accessibilityLabel={it.label}>
                <View style={[styles.pill, active && styles.pillActive]}>
                  <Icon
                    name={it.icon}
                    size={22}
                    color={active ? '#fff' : colors.textFaint}
                  />
                  {active ? <Text style={styles.label}>{it.label}</Text> : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      </Glass>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 14,
  },
  bar: {},
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  item: {flex: 1, alignItems: 'center'},
  pill: {
    height: 46,
    minWidth: 46,
    paddingHorizontal: 16,
    borderRadius: 23,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  pillActive: {
    backgroundColor: 'rgba(124,58,237,0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  label: {color: '#fff', fontSize: 14, fontWeight: '600'},
});
