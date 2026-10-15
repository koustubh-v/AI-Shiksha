import { Test, TestingModule } from '@nestjs/testing';
import { SectionsService } from './sections.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('SectionsService', () => {
  let service: SectionsService;
  const prismaMock = {
    courseSection: {
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findMany: jest.fn(),
    },
    sectionItem: {
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      findFirst: jest.fn(),
      findUnique: jest.fn(),
    },
    lectureContent: {
      create: jest.fn(),
      update: jest.fn(),
      findUnique: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SectionsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();
    service = module.get<SectionsService>(SectionsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('fetches ordered sections for a course', async () => {
    prismaMock.courseSection.findMany.mockResolvedValue([{ id: 's-1' }]);
    await expect(service.getSectionsByCourse('c-1')).resolves.toEqual([
      { id: 's-1' },
    ]);
  });
});
