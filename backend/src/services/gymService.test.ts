import { describe, it, expect, beforeEach } from 'vitest';
import { getCapacity, bookSlot, resetGym } from './gymService';

beforeEach(() => {
  resetGym();
});

describe('getCapacity', () => {
  it('returns 0% when no slots are booked', () => {
    const result = getCapacity('1');
    expect(result?.capacity).toBe(0);
  });

  it('returns null for a gym that does not exist', () => {
    const result = getCapacity('999');
    expect(result).toBeNull();
  });
});

describe('bookSlot', () => {
  it('successfully books a slot', () => {
    const result = bookSlot('1');
    expect(result).toBe(true);
  });

  it('does not overbook — rejects when gym is full', () => {
    for (let i = 0; i < 10; i++) {
      bookSlot('1');
    }
    const result = bookSlot('1');
    expect(result).toBe(false);
  });

  it('capacity reaches 100% when fully booked', () => {
    for (let i = 0; i < 10; i++) {
      bookSlot('1');
    }
    const result = getCapacity('1');
    expect(result?.capacity).toBe(100);
  });
});