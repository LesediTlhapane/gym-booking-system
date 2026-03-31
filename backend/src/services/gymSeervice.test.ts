import test from 'node:test';
import { bookSlot } from './gymService';

test('should not overbook', () => {
  for (let i = 0; i < 10; i++) {
    bookSlot();
  }

  const result = bookSlot();

  expect(result).toBe(false);
});
function expect(result: boolean) {
    return {
        toBe(expected: boolean) {
            if (result !== expected) {
                throw new Error(`Expected ${result} to be ${expected}`);
            }
        }
    };
}

