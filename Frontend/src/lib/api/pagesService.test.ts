import { describe, expect, it, vi, beforeEach } from 'vitest';

const getMock = vi.fn();
const deleteMock = vi.fn();
vi.mock('../api', () => ({
  default: {
    get: (...args: unknown[]) => getMock(...args),
    delete: (...args: unknown[]) => deleteMock(...args),
  },
}));

import { pagesService } from './pagesService';

describe('pagesService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('fetches all CMS pages', async () => {
    getMock.mockResolvedValue({ data: [{ slug: 'about' }] });
    await expect(pagesService.getPages()).resolves.toEqual([{ slug: 'about' }]);
    expect(getMock).toHaveBeenCalledWith('/pages');
  });

  it('fetches a page by slug', async () => {
    getMock.mockResolvedValue({ data: { slug: 'privacy' } });
    await expect(pagesService.getPageBySlug('privacy')).resolves.toEqual({ slug: 'privacy' });
    expect(getMock).toHaveBeenCalledWith('/pages/privacy');
  });
});
