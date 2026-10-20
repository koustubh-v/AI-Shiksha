import { Test, TestingModule } from '@nestjs/testing';
import { InstructorsService } from './instructors.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('InstructorsService', () => {
  let service: InstructorsService;
  const prismaMock = {
    instructorProfile: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
    course: { count: jest.fn(), findMany: jest.fn() },
    enrollment: { count: jest.fn(), findMany: jest.fn() },
    review: { aggregate: jest.fn(), findMany: jest.fn() },
    courseQA: { findMany: jest.fn() },
    user: { update: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [InstructorsService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<InstructorsService>(InstructorsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns all instructor profiles', async () => {
    prismaMock.instructorProfile.findMany.mockResolvedValue([{ id: 'ins-1' }]);
    await expect(service.findAll()).resolves.toEqual([{ id: 'ins-1' }]);
  });
});
