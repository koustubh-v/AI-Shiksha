import { OptionalJwtAuthGuard } from './optional-jwt-auth.guard';

describe('OptionalJwtAuthGuard', () => {
  const guard = new OptionalJwtAuthGuard();

  it('returns authenticated user when present', () => {
    const user = { userId: 'u-1', role: 'STUDENT' };
    expect(guard.handleRequest(null, user)).toBe(user);
  });

  it('returns null instead of throwing when user is missing', () => {
    expect(guard.handleRequest(null, undefined)).toBeNull();
    expect(guard.handleRequest(new Error('invalid'), false)).toBeNull();
  });
});
