import { Test, TestingModule } from '@nestjs/testing';
import { CompletionsService } from './completions.service';
import { PrismaService } from '../../prisma/prisma.service';
import { MailService } from '../mail/mail.service';

describe('CompletionsService', () => {
  let service: CompletionsService;
  const prismaMock = {
    enrollment: { findFirst: jest.fn(), findUnique: jest.fn(), update: jest.fn(), updateMany: jest.fn() },
    certificate: { count: jest.fn(), create: jest.fn(), findFirst: jest.fn(), update: jest.fn() },
    courseProgress: { count: jest.fn(), findFirst: jest.fn(), findMany: jest.fn(), upsert: jest.fn() },
    course: { findUnique: jest.fn() },
    franchise: { findUnique: jest.fn() },
    lesson: { count: jest.fn(), findMany: jest.fn(), findUnique: jest.fn() },
    lessonProgress: { count: jest.fn(), upsert: jest.fn() },
    sectionItem: { count: jest.fn(), findMany: jest.fn(), findUnique: jest.fn() },
    sectionItemProgress: { count: jest.fn(), upsert: jest.fn() },
    user: { findUnique: jest.fn(), update: jest.fn() },
  };
  const mailMock = { sendCompletionEmail: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CompletionsService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: MailService, useValue: mailMock },
      ],
    }).compile();
    service = module.get<CompletionsService>(CompletionsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
