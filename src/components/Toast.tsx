import React from 'react';
import {StatusBar, StyleSheet, Text, View} from 'react-native';
import Glass from './Glass';

export default function Toast({message}: {message: string | null}) {
  if (!message) {
    return null;
  }
  return (
    <View style={styles.wrap} pointerEvents="none">
      <Glass radius={18} strong tint="rgba(248,113,113,0.18)">
        <Text style={styles.text}>{message}</Text>
      </Glass>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    top: (StatusBar.currentHeight ?? 24) + 10,
    left: 20,
    right: 20,
  },
  text: {color: '#fff', fontSize: 14, paddingVertical: 12, paddingHorizontal: 16},
});
