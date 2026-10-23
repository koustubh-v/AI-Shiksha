import { Test, TestingModule } from '@nestjs/testing';
import { ReviewsService } from './reviews.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('ReviewsService', () => {
  let service: ReviewsService;
  const prismaMock = {
    course: { findUnique: jest.fn() },
    review: { aggregate: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), upsert: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReviewsService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<ReviewsService>(ReviewsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns reviews for a course', async () => {
    prismaMock.review.findMany.mockResolvedValue([{ id: 'r-1', rating: 5 }]);
    await expect(service.getReviewsForCourse('c-1')).resolves.toEqual([
      { id: 'r-1', rating: 5 },
    ]);
  });
});
