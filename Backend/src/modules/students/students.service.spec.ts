import { Test, TestingModule } from '@nestjs/testing';
import { StudentsService } from './students.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('StudentsService', () => {
  let service: StudentsService;
  const prismaMock = {
    enrollment: { count: jest.fn(), findFirst: jest.fn() },
    certificate: { count: jest.fn() },
    lessonProgress: { count: jest.fn() },
    milestone: { count: jest.fn(), create: jest.fn(), findFirst: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
    user: { findUnique: jest.fn(), update: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [StudentsService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<StudentsService>(StudentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns scheduled meetings array', async () => {
    const meetings = await service.getMeetings('u-1');
    expect(Array.isArray(meetings)).toBe(true);
    expect(meetings.length).toBeGreaterThan(0);
  });
});
