import { Test, TestingModule } from '@nestjs/testing';
import { MailerService } from '@nestjs-modules/mailer';
import { InvoicesService } from './invoices.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('InvoicesService', () => {
  let service: InvoicesService;
  const prismaMock = {
    payment: { findUnique: jest.fn() },
  };
  const mailerMock = {
    sendMail: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvoicesService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: MailerService, useValue: mailerMock },
      ],
    }).compile();

    service = module.get<InvoicesService>(InvoicesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('throws when generating invoice for a missing payment', async () => {
    prismaMock.payment.findUnique.mockResolvedValue(null);
    await expect(service.generateInvoicePdf('missing')).rejects.toThrow();
  });
});
