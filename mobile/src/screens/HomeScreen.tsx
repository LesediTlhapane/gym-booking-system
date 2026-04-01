import { useEffect } from 'react';
import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { useGym } from '../hooks/useGym';
import { CapacityBar } from '../components/CapacityBar';
import { BookButton } from '../components/BookButton';

export default function HomeScreen() {
  const { capacity, loading, error, booked, fetchCapacity, book } = useGym();

  useEffect(() => {
    fetchCapacity();
  }, []);

  // ✅ Loading state
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#6366F1" />
        <Text style={styles.hint}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏋️ Gym Capacity</Text>

      {/* ✅ Error state */}
      {error && <Text style={styles.error}>{error}</Text>}

      {/* ✅ Success state */}
      {booked && <Text style={styles.success}>✅ Slot booked successfully!</Text>}

      <CapacityBar capacity={capacity} />
      <BookButton onPress={book} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, paddingTop: 60, backgroundColor: '#F9FAFB' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 32, color: '#111827' },
  error: { color: '#EF4444', marginBottom: 16, fontWeight: '500' },
  success: { color: '#16A34A', marginBottom: 16, fontWeight: '500' },
  hint: { color: '#9CA3AF', marginTop: 8 },
});