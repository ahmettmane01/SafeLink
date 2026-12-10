import React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Line,
  Path,
  Stop,
} from 'react-native-svg';

const SHIELD = 'M50 4L88 18V48C88 72 70 88 50 97C30 88 12 72 12 48V18Z';
const SHIELD_IN =
  'M50 9L83 21V48C83 69 67 83 50 91C33 83 17 69 17 48V21Z';

/** Emblem: shield + globe + orbit + keyhole. No letters. */
export default function Logo({size = 64}: {size?: number}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <LinearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#22D3EE" />
          <Stop offset="0.5" stopColor="#7C3AED" />
          <Stop offset="1" stopColor="#EC4899" />
        </LinearGradient>
        <LinearGradient id="lf" x1="0" y1="0" x2="0.4" y2="1">
          <Stop offset="0" stopColor="#14104A" />
          <Stop offset="1" stopColor="#080A22" />
        </LinearGradient>
      </Defs>
      <Path d={SHIELD} fill="url(#lg)" />
      <Path d={SHIELD_IN} fill="url(#lf)" />
      <G stroke="url(#lg)" strokeWidth={1.4} fill="none">
        <Circle cx={50} cy={50} r={20} />
        <Ellipse cx={50} cy={50} rx={8.5} ry={20} />
        <Line x1={30} y1={50} x2={70} y2={50} />
        <Line x1={50} y1={30} x2={50} y2={70} />
        <Line x1={34.6} y1={40} x2={65.4} y2={40} />
        <Line x1={34.6} y1={60} x2={65.4} y2={60} />
      </G>
      <G rotation={-28} origin="50, 50">
        <Ellipse
          cx={50}
          cy={50}
          rx={30}
          ry={9.5}
          stroke="url(#lg)"
          strokeWidth={1.8}
          fill="none"
        />
        <Circle cx={80} cy={50} r={3.2} fill="#FFFFFF" />
      </G>
      <Circle cx={50} cy={50} r={7.6} fill="url(#lg)" />
      <Circle cx={50} cy={48.6} r={2.2} fill="#080A22" />
      <Path d="M48.7 49.5H51.3L52.2 55H47.8Z" fill="#080A22" />
    </Svg>
  );
}
