import { Test, TestingModule } from '@nestjs/testing';
import { QuizzesService } from './quizzes.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('QuizzesService', () => {
  let service: QuizzesService;
  const prismaMock = {
    quiz: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn(), delete: jest.fn() },
    quizQuestion: { create: jest.fn(), update: jest.fn(), delete: jest.fn() },
    quizSubmission: { count: jest.fn(), create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
    sectionItem: { findFirst: jest.fn() },
    sectionItemProgress: { upsert: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [QuizzesService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<QuizzesService>(QuizzesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('lists quizzes via Prisma', async () => {
    prismaMock.quiz.findMany.mockResolvedValue([{ id: 'q-1' }]);
    await expect(service.findAll()).resolves.toEqual([{ id: 'q-1' }]);
  });
});
