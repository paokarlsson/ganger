import { describe, expect, it } from 'vitest';
import { clamp, decimal, seconds } from './numbers';

describe('numbers', () => {
  it('håller ett värde inom spannet', () => {
    expect(clamp(5, 0, 3)).toBe(3);
    expect(clamp(-1, 0, 3)).toBe(0);
  });

  it('skriver decimaltal med decimalkomma', () => {
    expect(decimal(3.24)).toBe('3,2');
    expect(decimal(0.84, 2)).toBe('0,84');
    expect(decimal(2)).toBe('2,0');
  });

  it('skriver sekunder med hårt mellanslag före enheten', () => {
    expect(seconds(3.24)).toBe('3,2 s');
  });
});
