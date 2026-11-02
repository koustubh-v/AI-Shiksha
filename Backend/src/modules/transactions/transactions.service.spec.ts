import { Test, TestingModule } from '@nestjs/testing';
import { TransactionsService } from './transactions.service';
import { PrismaService } from '../../prisma/prisma.service';
import { InvoicesService } from '../invoices/invoices.service';

describe('TransactionsService', () => {
  let service: TransactionsService;
  const prismaMock = {
    payment: { findMany: jest.fn(), findUnique: jest.fn() },
  };
  const invoicesMock = {
    generateInvoicePdf: jest.fn(),
    sendInvoiceEmail: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransactionsService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: InvoicesService, useValue: invoicesMock },
      ],
    }).compile();
    service = module.get<TransactionsService>(TransactionsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('lists transactions for a user', async () => {
    prismaMock.payment.findMany.mockResolvedValue([
      {
        id: 'tx-1',
        amount: 499,
        currency: 'INR',
        payment_status: 'success',
        created_at: new Date('2026-10-15'),
        course: { id: 'c-1', title: 'AI 101', slug: 'ai-101', thumbnail_url: null },
      },
    ]);
    const res = await service.getMyTransactions('u-1');
    expect(res).toHaveLength(1);
    expect(prismaMock.payment.findMany).toHaveBeenCalledTimes(1);
  });
});
