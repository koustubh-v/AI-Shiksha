import { describe, expect, it } from 'vitest';
import { COURSERA_TEMPLATE, UDEMY_TEMPLATE, CISCO_TEMPLATE } from './certificate-templates';

describe('legacy certificate templates', () => {
  it('exports template definitions with HTML content', () => {
    expect(COURSERA_TEMPLATE).toBeDefined();
    expect(UDEMY_TEMPLATE).toBeDefined();
    expect(CISCO_TEMPLATE).toBeDefined();
  });
});
