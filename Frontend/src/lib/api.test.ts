import { describe, expect, it } from 'vitest';
import api, { Courses, Enrollments, Support } from './api';

describe('api client exports', () => {
  it('exposes configured axios instance and domain wrappers', () => {
    expect(api.defaults.baseURL).toBeDefined();
    expect(typeof Courses.getAll).toBe('function');
    expect(typeof Enrollments.getMyEnrollments).toBe('function');
    expect(Support).toBeDefined();
  });
});
