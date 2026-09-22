import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from './roles.guard';
import { Role } from '../../enums/role.enum';

describe('RolesGuard', () => {
  const createContext = (user: any) =>
    ({
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({ user }),
      }),
    }) as unknown as ExecutionContext;

  it('allows access when no roles metadata is defined', () => {
    const reflector = { getAllAndOverride: jest.fn().mockReturnValue(undefined) } as unknown as Reflector;
    const guard = new RolesGuard(reflector);
    expect(guard.canActivate(createContext({ role: Role.STUDENT }))).toBe(true);
  });

  it('allows SUPER_ADMIN to bypass role restrictions', () => {
    const reflector = { getAllAndOverride: jest.fn().mockReturnValue([Role.INSTRUCTOR]) } as unknown as Reflector;
    const guard = new RolesGuard(reflector);
    expect(guard.canActivate(createContext({ role: Role.SUPER_ADMIN }))).toBe(true);
  });

  it('allows users holding a required role', () => {
    const reflector = { getAllAndOverride: jest.fn().mockReturnValue([Role.ADMIN, Role.INSTRUCTOR]) } as unknown as Reflector;
    const guard = new RolesGuard(reflector);
    expect(guard.canActivate(createContext({ role: Role.INSTRUCTOR }))).toBe(true);
  });

  it('denies users without a required role or when user is missing', () => {
    const reflector = { getAllAndOverride: jest.fn().mockReturnValue([Role.ADMIN]) } as unknown as Reflector;
    const guard = new RolesGuard(reflector);
    expect(guard.canActivate(createContext({ role: Role.STUDENT }))).toBe(false);
    expect(guard.canActivate(createContext(undefined))).toBe(false);
  });
});
