import { useState } from 'react';
import { getCapacity, bookSlot } from '../services/api';

export function useGym() {
  const [capacity, setCapacity] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchCapacity = async () => {
    setLoading(true);
    const data = await getCapacity();
    setCapacity(data.capacity);
    setLoading(false);
  };

  const book = async () => {
    setLoading(true);
    await bookSlot();
    await fetchCapacity();
    setLoading(false);
  };

  return { capacity, loading, fetchCapacity, book };
}