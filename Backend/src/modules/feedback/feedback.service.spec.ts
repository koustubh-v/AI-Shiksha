import { Test, TestingModule } from '@nestjs/testing';
import { FeedbackService } from './feedback.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('FeedbackService', () => {
  let service: FeedbackService;
  const prismaMock = {
    studentFeedback: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [FeedbackService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<FeedbackService>(FeedbackService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('lists feedback records for admins', async () => {
    prismaMock.studentFeedback.findMany.mockResolvedValue([{ id: 'f-1' }]);
    await expect(service.getAdminFeedback('fr-1')).resolves.toEqual([{ id: 'f-1' }]);
  });
});
