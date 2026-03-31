import { useEffect } from 'react';
import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useGym } from '../hooks/useGym';
import { CapacityBar } from '../components/CapacityBar';
import { BookButton } from '../components/BookButton';

export default function HomeScreen() {
  const { capacity, loading, fetchCapacity, book } = useGym();

  useEffect(() => {
    fetchCapacity();
  }, []);

  if (loading) return <ActivityIndicator />;

  return (
    <View>
      <CapacityBar capacity={capacity} />
      <BookButton onPress={book} />
    </View>
  );
}