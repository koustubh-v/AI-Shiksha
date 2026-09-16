import { Test, TestingModule } from '@nestjs/testing';
import { RazorpayService } from './razorpay.service';
import { PrismaService } from '../../prisma/prisma.service';
import { MailService } from '../mail/mail.service';

describe('RazorpayService', () => {
  let service: RazorpayService;
  const prismaMock = {
    razorpaySetting: { findUnique: jest.fn(), upsert: jest.fn() },
    franchise: { findFirst: jest.fn() },
    course: { findMany: jest.fn() },
    coupon: { findFirst: jest.fn(), update: jest.fn() },
    payment: { findMany: jest.fn(), create: jest.fn(), updateMany: jest.fn() },
    enrollment: { upsert: jest.fn(), findMany: jest.fn() },
    user: { findUnique: jest.fn() },
  };
  const mailMock = {
    sendMail: jest.fn(),
    sendEnrollmentEmail: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RazorpayService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: MailService, useValue: mailMock },
      ],
    }).compile();

    service = module.get<RazorpayService>(RazorpayService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('queries transactions scoped to franchise', async () => {
    prismaMock.payment.findMany.mockResolvedValue([
      { id: 'pay-1', user_id: 'u-1', course_id: 'c-1', created_at: new Date('2026-09-01') },
    ]);
    prismaMock.enrollment.findMany.mockResolvedValue([]);
    const result = await service.getTransactions('fr-1');
    expect(result).toHaveLength(1);
    expect(prismaMock.payment.findMany).toHaveBeenCalled();
    expect(prismaMock.enrollment.findMany).toHaveBeenCalled();
  });
});
