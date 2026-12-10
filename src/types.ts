export type Status = 'disconnected' | 'connecting' | 'connected' | 'disconnecting';

export type Tab = 'home' | 'servers' | 'settings';

export interface Country {
  code: string;
  name: string;
  region: 'Africa' | 'Middle East' | 'Asia' | 'Europe' | 'Americas' | 'Oceania';
}

export type ConfigMap = Record<string, string>;

export interface Stats {
  rx: number;
  tx: number;
}
