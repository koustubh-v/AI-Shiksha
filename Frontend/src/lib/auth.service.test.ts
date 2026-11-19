import { describe, expect, it, vi, beforeEach } from 'vitest';

const postMock = vi.fn();
const getMock = vi.fn();

vi.mock('./api', () => ({
  default: {
    post: (...args: unknown[]) => postMock(...args),
    get: (...args: unknown[]) => getMock(...args),
  },
}));

import { authService } from './auth.service';

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('posts credentials on login', async () => {
    postMock.mockResolvedValue({ data: { access_token: 'tok', user: { id: '1' } } });
    const res = await authService.login('a@b.com', 'pw');
    expect(postMock).toHaveBeenCalledWith('/auth/login', { email: 'a@b.com', password: 'pw' });
    expect(res.access_token).toBe('tok');
  });

  it('fetches profile from /auth/profile', async () => {
    getMock.mockResolvedValue({ data: { id: '1', name: 'Alice' } });
    await expect(authService.getProfile()).resolves.toEqual({ id: '1', name: 'Alice' });
  });
});
