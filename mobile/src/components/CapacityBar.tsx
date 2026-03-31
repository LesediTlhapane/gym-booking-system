import React from 'react';
import { View, Text } from 'react-native';

export function CapacityBar({ capacity }: { capacity: number }) {
  return (
    <View>
      <Text>Capacity: {capacity}%</Text>
    </View>
  );
}