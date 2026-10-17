import { Test, TestingModule } from '@nestjs/testing';
import { LessonsService } from './lessons.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('LessonsService', () => {
  let service: LessonsService;
  const prismaMock = {
    lesson: {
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
        LessonsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();
    service = module.get<LessonsService>(LessonsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns lessons list from findAll', async () => {
    prismaMock.lesson.findMany.mockResolvedValue([{ id: 'l-1' }]);
    await expect(service.findAll('m-1')).resolves.toEqual([{ id: 'l-1' }]);
  });
});
