import React from 'react';
import { Button } from 'react-native';

export function BookButton({ onPress }: { onPress: () => void }) {
  return <Button title="Book Slot" onPress={onPress} />;
}