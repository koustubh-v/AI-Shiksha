import { Test, TestingModule } from '@nestjs/testing';
import { FranchisesService } from './franchises.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('FranchisesService', () => {
  let service: FranchisesService;
  const prismaMock = {
    franchise: {
      create: jest.fn(),
      delete: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
    },
    course: { count: jest.fn() },
    enrollment: { count: jest.fn() },
    payment: { aggregate: jest.fn() },
    user: { count: jest.fn(), findFirst: jest.fn(), update: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [FranchisesService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<FranchisesService>(FranchisesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('rejects unregistered domains in verifyDomainForCaddy', async () => {
    prismaMock.franchise.findFirst.mockResolvedValue(null);
    await expect(service.verifyDomainForCaddy('unknown.example.com')).rejects.toThrow(
      'not registered or active',
    );
  });
});
