import { Test, TestingModule } from '@nestjs/testing';
import { CoursesService } from './courses.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('CoursesService', () => {
  let service: CoursesService;
  const prismaMock = {
    course: {
      create: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    instructorProfile: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
    user: { findUnique: jest.fn() },
    enrollment: { findUnique: jest.fn() },
    sectionItem: { findUnique: jest.fn() },
    lectureContent: { findUnique: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CoursesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();
    service = module.get<CoursesService>(CoursesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('lists courses via Prisma', async () => {
    prismaMock.course.findMany.mockResolvedValue([
      {
        id: 'course-1',
        title: 'AI 101',
        slug: 'ai-101',
        status: 'PUBLISHED',
        _count: { enrollments: 4, reviews: 1 },
        reviews: [{ rating: 5 }],
        modules: [{ _count: { lessons: 3 } }],
        sections: [],
        instructor: { user: { name: 'Ada' } },
      },
    ]);
    const res = await service.findAll();
    expect(res).toHaveLength(1);
    expect(prismaMock.course.findMany).toHaveBeenCalledTimes(1);
  });
});
