import { Test, TestingModule } from '@nestjs/testing';
import { AssignmentsService } from './assignments.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('AssignmentsService', () => {
  let service: AssignmentsService;
  const prismaMock = {
    assignment: { create: jest.fn(), update: jest.fn(), findUnique: jest.fn() },
    assignmentSubmission: { create: jest.fn(), findFirst: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
    sectionItem: { findUnique: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [AssignmentsService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<AssignmentsService>(AssignmentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
