import React, {useMemo, useState} from 'react';
import {
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Flag from '../components/Flag';
import Glass from '../components/Glass';
import Icon from '../components/Icon';
import {COUNTRIES} from '../data/countries';
import type {ServerKind} from '../hooks/useVpn';
import {colors} from '../theme';
import type {Country} from '../types';

interface Props {
  selected: string;
  kindOf: (code: string) => ServerKind;
  onSelect: (code: string) => void;
}

const TAG: Record<ServerKind, {text: string; color: string}> = {
  dedicated: {text: 'Live', color: colors.green},
  default: {text: 'Shared', color: colors.cyan},
  none: {text: 'No server', color: colors.textFaint},
};

export default function ServersScreen({selected, kindOf, onSelect}: Props) {
  const [q, setQ] = useState('');

  const data = useMemo<Country[]>(() => {
    const needle = q.trim().toLowerCase();
    const rank = (c: Country) => {
      const k = kindOf(c.code);
      return k === 'dedicated' ? 0 : k === 'default' ? 1 : 2;
    };
    return COUNTRIES.filter(
      c =>
        !needle ||
        c.name.toLowerCase().includes(needle) ||
        c.code.toLowerCase() === needle ||
        c.region.toLowerCase().includes(needle),
    ).sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
  }, [q, kindOf]);

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Locations</Text>
      <Text style={styles.subtitle}>{COUNTRIES.length} countries</Text>

      <Glass radius={20} strong style={styles.searchBox}>
        <View style={styles.searchRow}>
          <Icon name="search" size={20} color={colors.textDim} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search country, e.g. Japan"
            placeholderTextColor={colors.textFaint}
            style={styles.input}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
          />
          {q ? (
            <Pressable onPress={() => setQ('')} hitSlop={10}>
              <Icon name="x" size={18} color={colors.textDim} />
            </Pressable>
          ) : null}
        </View>
      </Glass>

      <FlatList
        data={data}
        keyExtractor={c => c.code}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        initialNumToRender={14}
        windowSize={9}
        ListEmptyComponent={
          <Text style={styles.empty}>No country matches “{q}”.</Text>
        }
        renderItem={({item}) => {
          const active = item.code === selected;
          const tag = TAG[kindOf(item.code)];
          return (
            <Pressable onPress={() => onSelect(item.code)}>
              <Glass
                radius={20}
                strong={active}
                tint={active ? 'rgba(124,58,237,0.28)' : undefined}
                style={styles.row}>
                <View style={styles.rowInner}>
                  <Flag code={item.code} size={42} />
                  <View style={styles.rowText}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.region}>{item.region}</Text>
                  </View>
                  <Text style={[styles.tag, {color: tag.color}]}>{tag.text}</Text>
                  {active ? (
                    <Icon name="check" size={20} color={colors.green} />
                  ) : null}
                </View>
              </Glass>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    paddingTop: (StatusBar.currentHeight ?? 24) + 12,
    paddingHorizontal: 20,
  },
  title: {color: '#fff', fontSize: 26, fontWeight: '700'},
  subtitle: {color: colors.textFaint, fontSize: 13, marginTop: 2},
  searchBox: {marginTop: 14},
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    height: 52,
  },
  input: {flex: 1, color: '#fff', fontSize: 16, paddingVertical: 0},
  list: {paddingTop: 14, paddingBottom: 120, gap: 10},
  row: {},
  rowInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  rowText: {flex: 1},
  name: {color: '#fff', fontSize: 16, fontWeight: '600'},
  region: {color: colors.textFaint, fontSize: 12, marginTop: 1},
  tag: {fontSize: 12, fontWeight: '600'},
  empty: {color: colors.textDim, textAlign: 'center', marginTop: 40},
});
