import React from 'react';
import Svg, {Path} from 'react-native-svg';

export type IconName =
  | 'power'
  | 'search'
  | 'home'
  | 'globe'
  | 'sliders'
  | 'check'
  | 'x'
  | 'down'
  | 'up'
  | 'clock'
  | 'shield'
  | 'trash'
  | 'chevron'
  | 'plus'
  | 'lock';

const PATHS: Record<IconName, string[]> = {
  power: ['M18.36 6.64a9 9 0 1 1-12.73 0', 'M12 2v10'],
  search: ['M11 3a8 8 0 1 0 0 16a8 8 0 1 0 0-16', 'M21 21l-4.35-4.35'],
  home: ['M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', 'M9 22V12h6v10'],
  globe: [
    'M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20',
    'M2 12h20',
    'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
  ],
  sliders: [
    'M4 21v-7',
    'M4 10V3',
    'M12 21v-9',
    'M12 8V3',
    'M20 21v-5',
    'M20 12V3',
    'M1 14h6',
    'M9 8h6',
    'M17 16h6',
  ],
  check: ['M20 6L9 17l-5-5'],
  x: ['M18 6L6 18', 'M6 6l12 12'],
  down: ['M12 5v14', 'M19 12l-7 7-7-7'],
  up: ['M12 19V5', 'M5 12l7-7 7 7'],
  clock: ['M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20', 'M12 6v6l4 2'],
  shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
  trash: ['M3 6h18', 'M8 6V4h8v2', 'M19 6l-1 14H6L5 6'],
  chevron: ['M9 18l6-6-6-6'],
  plus: ['M12 5v14', 'M5 12h14'],
  lock: [
    'M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z',
    'M7 11V7a5 5 0 0 1 10 0v4',
  ],
};

interface Props {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export default function Icon({
  name,
  size = 22,
  color = '#fff',
  strokeWidth = 1.9,
}: Props) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round">
      {PATHS[name].map((d, i) => (
        <Path key={i} d={d} />
      ))}
    </Svg>
  );
}
