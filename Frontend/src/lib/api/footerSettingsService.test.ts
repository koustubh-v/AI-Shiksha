import { describe, expect, it, vi, beforeEach } from 'vitest';

const getMock = vi.fn();
const putMock = vi.fn();
vi.mock('../api', () => ({
  default: {
    get: (...args: unknown[]) => getMock(...args),
    put: (...args: unknown[]) => putMock(...args),
  },
}));

import { footerSettingsService } from './footerSettingsService';

describe('footerSettingsService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('normalizes non-array menus and social_links to empty arrays', async () => {
    getMock.mockResolvedValue({ data: { id: '1', menus: null, social_links: undefined } });
    const res = await footerSettingsService.getSettings();
    expect(res.menus).toEqual([]);
    expect(res.social_links).toEqual([]);
  });

  it('sends PUT when updating settings', async () => {
    putMock.mockResolvedValue({ data: { site_title: 'AI Shiksha' } });
    await expect(footerSettingsService.updateSettings({ site_title: 'AI Shiksha' })).resolves.toEqual({
      site_title: 'AI Shiksha',
    });
    expect(putMock).toHaveBeenCalledWith('/footer-settings', { site_title: 'AI Shiksha' });
  });
});
