type Gym = {
    id: string;
    capacity: number;
    booked: number;
  };
  
  const gym: Gym = {
    id: '1',
    capacity: 10,
    booked: 0,
  };
  
  export function getCapacity() {
    return (gym.booked / gym.capacity) * 100;
  }
  
  export function bookSlot(): boolean {
    if (gym.booked >= gym.capacity) {
      return false;
    }
  
    gym.booked += 1;
    return true;
  }