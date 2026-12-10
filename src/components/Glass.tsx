import React, {useMemo} from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import Svg, {Defs, LinearGradient, Rect, Stop} from 'react-native-svg';
import {colors} from '../theme';

let counter = 0;

interface Props {
  children?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  radius?: number;
  /** extra tint laid over the glass, e.g. green when connected */
  tint?: string;
  strong?: boolean;
}

/**
 * Frosted-glass panel: translucent body, diagonal light sheen,
 * bright top edge and a hairline border.
 */
export default function Glass({
  children,
  style,
  radius = 24,
  tint,
  strong,
}: Props) {
  const id = useMemo(() => `g${++counter}`, []);
  return (
    <View style={[{borderRadius: radius, overflow: 'hidden'}, style]}>
      <View
        style={[
          StyleSheet.absoluteFill,
          {backgroundColor: strong ? colors.glassFillStrong : colors.glassFill},
        ]}
      />
      {tint ? (
        <View style={[StyleSheet.absoluteFill, {backgroundColor: tint}]} />
      ) : null}
      <Svg
        width="100%"
        height="100%"
        style={StyleSheet.absoluteFill}
        pointerEvents="none">
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.20" />
            <Stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.03" />
            <Stop offset="1" stopColor="#FFFFFF" stopOpacity="0.07" />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 0,
          left: radius * 0.6,
          right: radius * 0.6,
          height: 1,
          backgroundColor: colors.glassHighlight,
        }}
      />
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: radius,
            borderWidth: 1,
            borderColor: colors.glassBorder,
          },
        ]}
      />
      {children}
    </View>
  );
}
