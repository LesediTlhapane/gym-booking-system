import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function CapacityBar({ capacity }: { capacity: number }) {
  // ✅ Changed: added a visual fill bar and colour coding
  const color = capacity >= 90 ? '#EF4444' : capacity >= 60 ? '#F59E0B' : '#22C55E';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Live Capacity: {capacity}%</Text>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${capacity}%` as any, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 24 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 8, color: '#111827' },
  track: {
    height: 20,
    backgroundColor: '#E5E7EB',
    borderRadius: 10,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: 10 },
});