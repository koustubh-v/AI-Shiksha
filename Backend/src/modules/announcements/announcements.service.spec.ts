import { Test, TestingModule } from '@nestjs/testing';
import { AnnouncementsService } from './announcements.service';
import { PrismaService } from '../../prisma/prisma.service';
import { MailService } from '../mail/mail.service';

describe('AnnouncementsService', () => {
  let service: AnnouncementsService;
  const prismaMock = {
    announcement: { create: jest.fn(), findMany: jest.fn(), findUnique: jest.fn(), update: jest.fn(), delete: jest.fn() },
    franchise: { findUnique: jest.fn() },
    user: { findMany: jest.fn(), findUnique: jest.fn() },
  };
  const mailMock = { sendAnnouncementEmail: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AnnouncementsService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: MailService, useValue: mailMock },
      ],
    }).compile();
    service = module.get<AnnouncementsService>(AnnouncementsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('fetches active announcements for a student', async () => {
    prismaMock.announcement.findMany.mockResolvedValue([{ id: 'a-1', is_active: true }]);
    await expect(service.findActiveForStudent('fr-1')).resolves.toEqual([
      { id: 'a-1', is_active: true },
    ]);
  });
});
