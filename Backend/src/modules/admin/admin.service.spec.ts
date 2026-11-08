import { Test, TestingModule } from '@nestjs/testing';
import { AdminService } from './admin.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('AdminService', () => {
  let service: AdminService;
  const prismaMock = {
    courseProgress: { count: jest.fn() },
    franchise: { findFirst: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
    instructorProfile: { findMany: jest.fn() },
    payment: { aggregate: jest.fn(), findMany: jest.fn() },
    supportTicket: { findMany: jest.fn() },
    user: { count: jest.fn(), findMany: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [AdminService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<AdminService>(AdminService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('fetches the first franchise record', async () => {
    prismaMock.franchise.findFirst.mockResolvedValue({ id: 'fr-1' });
    await expect(service.getFirstFranchise()).resolves.toEqual({ id: 'fr-1' });
  });
});
