import React, {useState} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {flagEmoji} from '../utils/format';

/** Flag is fetched automatically from the country code; emoji shows until it loads. */
export default function Flag({code, size = 40}: {code: string; size?: number}) {
  const [failed, setFailed] = useState(false);
  const uri = `https://flagcdn.com/w160/${code.toLowerCase()}.png`;
  return (
    <View
      style={[
        styles.wrap,
        {width: size, height: size, borderRadius: size / 2},
      ]}>
      <Text style={{fontSize: size * 0.55}}>{flagEmoji(code)}</Text>
      {!failed ? (
        <Image
          source={{uri}}
          resizeMode="cover"
          onError={() => setFailed(true)}
          style={StyleSheet.absoluteFill}
        />
      ) : null}
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            borderRadius: size / 2,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.35)',
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
});
