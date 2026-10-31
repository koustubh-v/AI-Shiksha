import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { PaymentsService } from './payments.service';
import { PrismaService } from '../../prisma/prisma.service';
import { MailService } from '../mail/mail.service';

describe('PaymentsService', () => {
  let service: PaymentsService;
  const prismaMock = {
    course: { findUnique: jest.fn() },
    enrollment: { create: jest.fn(), findUnique: jest.fn() },
    payment: { create: jest.fn() },
    user: { findUnique: jest.fn() },
  };
  const configMock = {
    get: jest.fn().mockReturnValue('sk_test_dummy'),
  };
  const mailMock = {
    sendCoursePurchaseEmail: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PaymentsService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: ConfigService, useValue: configMock },
        { provide: MailService, useValue: mailMock },
      ],
    }).compile();
    service = module.get<PaymentsService>(PaymentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
