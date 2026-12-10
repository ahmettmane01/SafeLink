import React, {useState} from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Flag from '../components/Flag';
import Glass from '../components/Glass';
import Icon from '../components/Icon';
import {countryByCode} from '../data/countries';
import {colors} from '../theme';
import type {ConfigMap} from '../types';

interface Props {
  country: string;
  saved: ConfigMap;
  onSave: (key: string, text: string) => Promise<boolean>;
  onRemove: (key: string) => void;
  onPickCountry: () => void;
  notify: (msg: string) => void;
}

export default function SettingsScreen({
  country,
  saved,
  onSave,
  onRemove,
  onPickCountry,
  notify,
}: Props) {
  const [text, setText] = useState('');
  const c = countryByCode(country);
  const keys = Object.keys(saved);

  const save = async (key: string) => {
    const ok = await onSave(key, text);
    if (ok) {
      setText('');
      notify('Server saved.');
    }
  };

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Settings</Text>

      <Text style={styles.section}>Add a server</Text>
      <Glass radius={24}>
        <View style={styles.card}>
          <Text style={styles.help}>
            Paste the WireGuard config from your VPN server. It must have
            AllowedIPs = 0.0.0.0/0 so every app is protected.
          </Text>

          <Pressable onPress={onPickCountry}>
            <Glass radius={16} strong>
              <View style={styles.pick}>
                {c ? <Flag code={c.code} size={32} /> : null}
                <Text style={styles.pickText}>{c?.name ?? country}</Text>
                <Text style={styles.change}>Change</Text>
              </View>
            </Glass>
          </Pressable>

          <Glass radius={16} style={styles.areaWrap}>
            <TextInput
              value={text}
              onChangeText={setText}
              multiline
              placeholder={'[Interface]\nPrivateKey = …\nAddress = 10.8.0.2/32\n\n[Peer]\nPublicKey = …\nEndpoint = 203.0.113.10:51820\nAllowedIPs = 0.0.0.0/0, ::/0'}
              placeholderTextColor={colors.textFaint}
              style={styles.area}
              autoCapitalize="none"
              autoCorrect={false}
              textAlignVertical="top"
            />
          </Glass>

          <View style={styles.btnRow}>
            <Pressable style={styles.btnFlex} onPress={() => save(country)}>
              <Glass radius={16} strong tint="rgba(124,58,237,0.45)">
                <Text style={styles.btnText}>Save for {c?.name ?? country}</Text>
              </Glass>
            </Pressable>
            <Pressable style={styles.btnFlex} onPress={() => save('*')}>
              <Glass radius={16} strong>
                <Text style={styles.btnText}>Save as default</Text>
              </Glass>
            </Pressable>
          </View>
        </View>
      </Glass>

      <Text style={styles.section}>Saved servers</Text>
      {keys.length === 0 ? (
        <Text style={styles.empty}>Nothing saved yet.</Text>
      ) : (
        keys.map(k => {
          const kc = k === '*' ? null : countryByCode(k);
          return (
            <Glass key={k} radius={18} style={styles.savedRow}>
              <View style={styles.savedInner}>
                {kc ? (
                  <Flag code={kc.code} size={34} />
                ) : (
                  <View style={styles.starBadge}>
                    <Icon name="shield" size={18} color="#fff" />
                  </View>
                )}
                <Text style={styles.savedName}>
                  {k === '*' ? 'Default (all other countries)' : kc?.name ?? k}
                </Text>
                <Pressable onPress={() => onRemove(k)} hitSlop={10}>
                  <Icon name="trash" size={20} color={colors.red} />
                </Pressable>
              </View>
            </Glass>
          );
        })
      )}

      <Text style={styles.section}>About</Text>
      <Glass radius={20}>
        <View style={styles.card}>
          <View style={styles.aboutRow}>
            <Icon name="lock" size={18} color={colors.cyan} />
            <Text style={styles.aboutText}>
              Traffic of every app is tunnelled with WireGuard through your own
              server. SafeLink v1.0
            </Text>
          </View>
        </View>
      </Glass>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {flex: 1},
  content: {
    paddingTop: (StatusBar.currentHeight ?? 24) + 12,
    paddingHorizontal: 20,
    paddingBottom: 130,
  },
  title: {color: '#fff', fontSize: 26, fontWeight: '700'},
  section: {
    color: colors.textDim,
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 22,
    marginBottom: 10,
  },
  card: {padding: 16, gap: 12},
  help: {color: colors.textDim, fontSize: 13, lineHeight: 19},
  pick: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
  },
  pickText: {flex: 1, color: '#fff', fontSize: 15, fontWeight: '600'},
  change: {color: colors.cyan, fontSize: 13, fontWeight: '600', paddingRight: 6},
  areaWrap: {},
  area: {
    minHeight: 170,
    color: '#fff',
    fontSize: 13,
    padding: 14,
    fontFamily: 'monospace',
  },
  btnRow: {flexDirection: 'row', gap: 10},
  btnFlex: {flex: 1},
  btnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
    paddingVertical: 14,
  },
  empty: {color: colors.textFaint, fontSize: 14},
  savedRow: {marginBottom: 10},
  savedInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
  },
  starBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(124,58,237,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  savedName: {flex: 1, color: '#fff', fontSize: 15, fontWeight: '600'},
  aboutRow: {flexDirection: 'row', gap: 12, alignItems: 'flex-start'},
  aboutText: {flex: 1, color: colors.textDim, fontSize: 13, lineHeight: 19},
});
