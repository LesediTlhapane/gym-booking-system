import { useState } from 'react';
import { getCapacity, bookSlot } from '../services/api';

export function useGym() {
  const [capacity, setCapacity] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);   // ✅ Added
  const [booked, setBooked] = useState(false);               // ✅ Added for success state

  const fetchCapacity = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCapacity() as { capacity: number };
      setCapacity(data.capacity);
    } catch (e) {
      setError('Failed to load capacity.');                   // ✅ Added
    } finally {
      setLoading(false);
    }
  };

  const book = async () => {
    setLoading(true);
    setError(null);
    setBooked(false);
    try {
      await bookSlot();
      setBooked(true);                                        // ✅ Added success state
      await fetchCapacity();
    } catch (e) {
      setError('Booking failed. The gym may be full.');       // ✅ Added
    } finally {
      setLoading(false);
    }
  };

  return { capacity, loading, error, booked, fetchCapacity, book };
}