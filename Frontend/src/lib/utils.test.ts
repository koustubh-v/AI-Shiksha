import { describe, expect, it } from 'vitest';
import { cn, getImageUrl } from './utils';

describe('utils', () => {
  it('merges conditional and conflicting tailwind classes', () => {
    expect(cn('px-2 py-1', 'px-4', false && 'hidden')).toBe('py-1 px-4');
  });

  it('returns empty string for missing image paths', () => {
    expect(getImageUrl(null)).toBe('');
    expect(getImageUrl(undefined)).toBe('');
  });

  it('preserves absolute and data image URLs', () => {
    expect(getImageUrl('https://cdn.example.com/a.png')).toBe('https://cdn.example.com/a.png');
    expect(getImageUrl('data:image/png;base64,abc')).toBe('data:image/png;base64,abc');
  });

  it('normalizes relative paths against API origin without double slashes', () => {
    expect(getImageUrl('uploads/a.png')).toMatch(/\/uploads\/a\.png$/);
    expect(getImageUrl('/uploads/a.png')).not.toContain('//uploads');
  });
});
