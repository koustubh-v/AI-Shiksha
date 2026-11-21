import { describe, expect, it } from 'vitest';
import {
  CLASSIC_ELEGANCE,
  MODERN_MINIMALIST,
  CORPORATE_PROFESSIONAL,
  ACADEMIC_TRADITIONAL,
  DEFAULT_TEMPLATES,
} from './certificateTemplates';

describe('certificateTemplates', () => {
  it('includes all four default presets', () => {
    expect(DEFAULT_TEMPLATES.length).toBeGreaterThanOrEqual(4);
    expect(CLASSIC_ELEGANCE).toBeDefined();
    expect(MODERN_MINIMALIST).toBeDefined();
    expect(CORPORATE_PROFESSIONAL).toBeDefined();
    expect(ACADEMIC_TRADITIONAL).toBeDefined();
  });
});
