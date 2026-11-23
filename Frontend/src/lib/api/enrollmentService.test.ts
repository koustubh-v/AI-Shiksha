import { describe, expect, it, vi, beforeEach } from 'vitest';

const getMock = vi.fn();
vi.mock('@/lib/api', () => ({ default: { get: (...args: unknown[]) => getMock(...args) } }));

import { enrollmentService } from './enrollmentService';

describe('enrollmentService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('maps backend enrollment records to EnrolledCourse shape', async () => {
    getMock.mockResolvedValue({
      data: [
        {
          id: 'enr-1',
          course_id: 'c-1',
          student_id: 'u-1',
          progress_percentage: 40,
          status: 'active',
          course: {
            id: 'c-1',
            slug: 'ai-101',
            title: 'AI 101',
            description: 'Intro',
            thumbnail_url: null,
            instructor: { user: { name: 'Dr. Rao' } },
            lessons_count: 5,
            duration: '2h',
            certificate_enabled: true,
            reviews: [],
          },
        },
      ],
    });
    const res = await enrollmentService.getMyEnrollments();
    expect(getMock).toHaveBeenCalledWith('/enrollments/my');
    expect(res).toHaveLength(1);
    expect(res[0].course.instructor.name).toBe('Dr. Rao');
    expect(res[0].progress).toBe(40);
  });
});
