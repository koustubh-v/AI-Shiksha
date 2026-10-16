import { Test, TestingModule } from '@nestjs/testing';
import { ModulesService } from './modules.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('ModulesService', () => {
  let service: ModulesService;
  const prismaMock = {
    module: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ModulesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();
    service = module.get<ModulesService>(ModulesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns modules for a course', async () => {
    prismaMock.module.findMany.mockResolvedValue([{ id: 'm-1' }]);
    await expect(service.findAll('c-1')).resolves.toEqual([{ id: 'm-1' }]);
  });
});
