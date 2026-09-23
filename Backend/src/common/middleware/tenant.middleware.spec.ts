import { UnauthorizedException } from '@nestjs/common';
import { TenantMiddleware } from './tenant.middleware';
import { PrismaService } from '../../prisma/prisma.service';

describe('TenantMiddleware', () => {
  const prismaMock = {
    franchise: { findFirst: jest.fn() },
  };
  const middleware = new TenantMiddleware(prismaMock as unknown as PrismaService);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('attaches tenantId and branding when active franchise matches domain', async () => {
    const franchise = {
      id: 'fr-1',
      name: 'Acme',
      lms_name: 'Acme LMS',
      logo_url: null,
      primary_color: '#000',
    };
    prismaMock.franchise.findFirst.mockResolvedValue(franchise);
    const req: any = { headers: { 'x-franchise-domain': 'acme.example.com' }, hostname: 'localhost' };
    const next = jest.fn();

    await middleware.use(req, {} as any, next);

    expect(req.tenantId).toBe('fr-1');
    expect(req.tenantBranding).toEqual(franchise);
    expect(next).toHaveBeenCalledTimes(1);
  });

  it('allows localhost fallback when no franchise exists', async () => {
    prismaMock.franchise.findFirst.mockResolvedValue(null);
    const req: any = { headers: {}, hostname: 'localhost' };
    const next = jest.fn();

    await middleware.use(req, {} as any, next);

    expect(req.tenantId).toBeNull();
    expect(req.tenantBranding).toBeNull();
    expect(next).toHaveBeenCalledTimes(1);
  });

  it('rejects unknown non-system franchise domains', async () => {
    prismaMock.franchise.findFirst.mockResolvedValue(null);
    const req: any = { headers: { 'x-franchise-domain': 'unknown.invalid' }, hostname: 'unknown.invalid' };
    await expect(middleware.use(req, {} as any, jest.fn())).rejects.toThrow(
      UnauthorizedException,
    );
  });
});
