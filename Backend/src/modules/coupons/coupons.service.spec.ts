import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { CouponsService } from './coupons.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('CouponsService', () => {
  let service: CouponsService;
  const prismaMock = {
    franchise: { findFirst: jest.fn() },
    coupon: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    payment: { count: jest.fn() },
    course: { findFirst: jest.fn(), findMany: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CouponsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<CouponsService>(CouponsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('throws ConflictException when creating duplicate coupon code', async () => {
    prismaMock.coupon.findUnique.mockResolvedValue({ id: 'c-1' });
    await expect(
      service.create('fr-1', { code: 'SAVE10' }),
    ).rejects.toThrow(ConflictException);
  });

  it('throws NotFoundException when validating unknown coupon', async () => {
    prismaMock.coupon.findFirst.mockResolvedValue(null);
    await expect(
      service.validate('fr-1', 'NOPE', 'course-1', 'user-1'),
    ).rejects.toThrow(NotFoundException);
  });

  it('throws BadRequestException for expired coupon', async () => {
    prismaMock.coupon.findFirst.mockResolvedValue({
      id: 'c-1',
      code: 'OLD',
      is_active: true,
      end_date: new Date('2020-01-01'),
    });
    await expect(
      service.validate('fr-1', 'OLD', 'course-1', 'user-1'),
    ).rejects.toThrow(BadRequestException);
  });

  it('calculates capped percentage discount correctly', async () => {
    prismaMock.coupon.findFirst.mockResolvedValue({
      id: 'c-1',
      code: 'HALF',
      is_active: true,
      discount_type: 'PERCENTAGE',
      discount_value: 50,
      max_discount: 200,
      times_used: 0,
    });
    prismaMock.payment.count.mockResolvedValue(0);
    prismaMock.course.findFirst.mockResolvedValue({ id: 'course-1', price: 1000 });

    const res = await service.validate('fr-1', 'HALF', 'course-1', 'user-1');
    expect(res).toEqual({
      valid: true,
      original_price: 1000,
      discount_amount: 200,
      final_price: 800,
      coupon_id: 'c-1',
    });
  });
});
