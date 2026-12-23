import { merge } from '../src/merge';

describe('merge function', () => {
  test('merges three standard sorted arrays into ascending order', () => {
    const c1 = [9, 6, 3, 0]; // max to min
    const c2 = [1, 4, 7];    // min to max
    const c3 = [2, 5, 8];    // min to max

    expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test('handles arrays containing duplicate numbers', () => {
    const c1 = [10, 5, 5, 2];
    const c2 = [0, 2, 5, 8];
    const c3 = [5, 10, 10];

    expect(merge(c1, c2, c3)).toEqual([0, 2, 2, 5, 5, 5, 5, 8, 10, 10, 10]);
  });

  test('handles arrays with different lengths', () => {
    const c1 = [100, 50];
    const c2 = [0, 1, 2, 3, 4, 5];
    const c3 = [75];

    expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3, 4, 5, 50, 75, 100]);
  });

  test('handles empty arrays properly', () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([5, 3, 1], [], [])).toEqual([1, 3, 5]);
    expect(merge([], [2, 4, 6], [])).toEqual([2, 4, 6]);
    expect(merge([], [], [0, 7, 9])).toEqual([0, 7, 9]);
  });

  test('handles single-element arrays', () => {
    expect(merge([3], [1], [2])).toEqual([1, 2, 3]);
  });

  test('handles arrays starting from 0 and large values', () => {
    const c1 = [20, 10, 0];
    const c2 = [0, 15, 25];
    const c3 = [0, 5, 30];

    expect(merge(c1, c2, c3)).toEqual([0, 0, 0, 5, 10, 15, 20, 25, 30]);
  });
});
