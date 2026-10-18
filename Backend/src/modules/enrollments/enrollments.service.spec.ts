import { Test, TestingModule } from '@nestjs/testing';
import { EnrollmentsService } from './enrollments.service';
import { PrismaService } from '../../prisma/prisma.service';
import { CompletionsService } from '../completions/completions.service';
import { MailService } from '../mail/mail.service';

describe('EnrollmentsService', () => {
  let service: EnrollmentsService;
  const prismaMock = {
    enrollment: {
      findFirst: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
      count: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      updateMany: jest.fn(),
      delete: jest.fn(),
    },
    course: { findUnique: jest.fn() },
    user: { findFirst: jest.fn(), findUnique: jest.fn() },
    payment: { create: jest.fn(), updateMany: jest.fn() },
    certificate: { deleteMany: jest.fn(), updateMany: jest.fn() },
    courseProgress: { updateMany: jest.fn() },
    quizSubmission: { deleteMany: jest.fn() },
    sectionItemProgress: { deleteMany: jest.fn() },
  };
  const completionsMock = {};
  const mailMock = { sendEnrollmentEmail: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EnrollmentsService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: CompletionsService, useValue: completionsMock },
        { provide: MailService, useValue: mailMock },
      ],
    }).compile();
    service = module.get<EnrollmentsService>(EnrollmentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('checks whether a student is enrolled in a course', async () => {
    prismaMock.enrollment.findFirst.mockResolvedValue({ id: 'enr-1', status: 'active' });
    prismaMock.enrollment.findUnique.mockResolvedValue({ id: 'enr-1', status: 'active' });
    await expect(service.checkEnrollment('u-1', 'c-1')).resolves.toBe(true);
  });
});
