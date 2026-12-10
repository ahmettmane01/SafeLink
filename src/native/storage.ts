import AsyncStorage from '@react-native-async-storage/async-storage';
import type {ConfigMap} from '../types';

const K_CONFIGS = 'safelink.configs.v1';
const K_COUNTRY = 'safelink.country.v1';

export async function loadConfigs(): Promise<ConfigMap> {
  try {
    const raw = await AsyncStorage.getItem(K_CONFIGS);
    return raw ? (JSON.parse(raw) as ConfigMap) : {};
  } catch {
    return {};
  }
}

export async function saveConfigs(map: ConfigMap): Promise<void> {
  try {
    await AsyncStorage.setItem(K_CONFIGS, JSON.stringify(map));
  } catch {}
}

export async function loadCountry(): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(K_COUNTRY);
  } catch {
    return null;
  }
}

export async function saveCountry(code: string): Promise<void> {
  try {
    await AsyncStorage.setItem(K_COUNTRY, code);
  } catch {}
}
