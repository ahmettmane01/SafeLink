import React from 'react';
import {StyleSheet, useWindowDimensions} from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

/** Fully static backdrop — nothing here ever moves. */
function Background() {
  const {width: w, height: h} = useWindowDimensions();
  return (
    <Svg
      width={w}
      height={h}
      style={StyleSheet.absoluteFill}
      pointerEvents="none">
      <Defs>
        <LinearGradient id="bg" x1="0" y1="0" x2="0.5" y2="1">
          <Stop offset="0" stopColor="#0B0A2E" />
          <Stop offset="0.55" stopColor="#0A0F2C" />
          <Stop offset="1" stopColor="#050816" />
        </LinearGradient>
        <RadialGradient id="b1" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#7C3AED" stopOpacity="0.55" />
          <Stop offset="1" stopColor="#7C3AED" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="b2" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#22D3EE" stopOpacity="0.42" />
          <Stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="b3" cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#EC4899" stopOpacity="0.34" />
          <Stop offset="1" stopColor="#EC4899" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect width={w} height={h} fill="url(#bg)" />
      <Circle cx={w * 0.12} cy={h * 0.1} r={w * 0.85} fill="url(#b1)" />
      <Circle cx={w * 0.95} cy={h * 0.48} r={w * 0.75} fill="url(#b2)" />
      <Circle cx={w * 0.2} cy={h * 0.92} r={w * 0.8} fill="url(#b3)" />
    </Svg>
  );
}

export default React.memo(Background);
