import { Test, TestingModule } from '@nestjs/testing';
import { SupportService } from './support.service';
import { PrismaService } from '../../prisma/prisma.service';
import { MailService } from '../mail/mail.service';

describe('SupportService', () => {
  let service: SupportService;
  const prismaMock = {
    supportTicket: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn() },
    supportTicketMessage: { create: jest.fn() },
    user: { findUnique: jest.fn() },
  };
  const mailMock = { sendMail: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SupportService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: MailService, useValue: mailMock },
      ],
    }).compile();
    service = module.get<SupportService>(SupportService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns student tickets', async () => {
    prismaMock.supportTicket.findMany.mockResolvedValue([{ id: 't-1' }]);
    await expect(service.getStudentTickets('u-1')).resolves.toEqual([{ id: 't-1' }]);
  });
});
