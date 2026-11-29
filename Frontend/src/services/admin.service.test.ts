import { describe, expect, it, vi, beforeEach } from 'vitest';

const getMock = vi.fn();
vi.mock('../lib/api', () => ({ default: { get: (...args: unknown[]) => getMock(...args) } }));

import { adminService } from './admin.service';

describe('adminService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('fetches platform stats', async () => {
    getMock.mockResolvedValue({ data: [{ label: 'Users', value: '120' }] });
    await expect(adminService.getStats()).resolves.toEqual([{ label: 'Users', value: '120' }]);
    expect(getMock).toHaveBeenCalledWith('/admin/stats');
  });

  it('fetches admin course list', async () => {
    getMock.mockResolvedValue({ data: [{ id: 'c-1' }] });
    await expect(adminService.getCourses()).resolves.toEqual([{ id: 'c-1' }]);
    expect(getMock).toHaveBeenCalledWith('/courses/admin/all');
  });
});
