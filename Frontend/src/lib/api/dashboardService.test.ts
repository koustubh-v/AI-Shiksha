import { describe, expect, it, vi, beforeEach } from 'vitest';

const getMock = vi.fn();
vi.mock('@/lib/api', () => ({ default: { get: (...args: unknown[]) => getMock(...args) } }));

import { dashboardService } from './dashboardService';

describe('dashboardService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('fetches student dashboard metrics', async () => {
    getMock.mockResolvedValue({ data: { coursesEnrolled: 4 } });
    await expect(dashboardService.getMetrics()).resolves.toEqual({ coursesEnrolled: 4 });
    expect(getMock).toHaveBeenCalledWith('/students/metrics');
  });

  it('fetches resume course data', async () => {
    getMock.mockResolvedValue({ data: { courseId: 'c-1' } });
    await expect(dashboardService.getResumeCourse()).resolves.toEqual({ courseId: 'c-1' });
    expect(getMock).toHaveBeenCalledWith('/students/resume-course');
  });
});
