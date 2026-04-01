type Gym = {
    id: string;
    capacity: number;
    booked: number;
  };
  
  const gyms = new Map<string, Gym>([
    ['1', { id: '1', capacity: 10, booked: 0 }],
  ]);
  
  let isBooking = false;
  
  export function getCapacity(gymId: string) {
    const gym = gyms.get(gymId);
    if (!gym) return null;
    return {
      capacity: Math.round((gym.booked / gym.capacity) * 100),
      booked: gym.booked,
      total: gym.capacity,
    };
  }
  
  export function bookSlot(gymId: string): boolean {
    if (isBooking) return false;
    isBooking = true;
  
    try {
      const gym = gyms.get(gymId);
      if (!gym || gym.booked >= gym.capacity) return false;
      gym.booked += 1;
      return true;
    } finally {
      isBooking = false;
    }
  }
  
  // Test helper — resets gym state between unit tests
  export function resetGym(): void {
    const gym = gyms.get('1');
    if (gym) gym.booked = 0;
  }