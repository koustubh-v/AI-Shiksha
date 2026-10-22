import { Test, TestingModule } from '@nestjs/testing';
import { QaService } from './qa.service';
import { PrismaService } from '../../prisma/prisma.service';
import { MailService } from '../mail/mail.service';

describe('QaService', () => {
  let service: QaService;
  const prismaMock = {
    course: { findMany: jest.fn() },
    courseQA: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
    courseQAReply: { create: jest.fn() },
    sectionItem: { findUnique: jest.fn() },
  };
  const mailMock = { sendMail: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        QaService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: MailService, useValue: mailMock },
      ],
    }).compile();
    service = module.get<QaService>(QaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
