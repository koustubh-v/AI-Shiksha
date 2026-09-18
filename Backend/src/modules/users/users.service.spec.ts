import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../../prisma/prisma.service';
import { MailService } from '../mail/mail.service';

describe('UsersService', () => {
  let service: UsersService;
  const prismaMock = {
    user: {
      findFirst: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
    },
    instructorProfile: { upsert: jest.fn() },
    enrollment: { count: jest.fn(), findMany: jest.fn() },
    courseProgress: { count: jest.fn(), findMany: jest.fn() },
    lessonProgress: { count: jest.fn() },
    certificate: { count: jest.fn() },
    payment: { aggregate: jest.fn() },
  };
  const mailMock = {
    sendWelcomeEmail: jest.fn(),
    sendResetPasswordEmail: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: MailService, useValue: mailMock },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('looks up user by id', async () => {
    prismaMock.user.findUnique.mockResolvedValue({
      id: 'u-1',
      email: 'test@example.com',
    });
    await expect(service.findById('u-1')).resolves.toMatchObject({ id: 'u-1' });
  });

  it('looks up user by reset token', async () => {
    prismaMock.user.findFirst.mockResolvedValue({ id: 'u-2' });
    await expect(service.findByResetToken('tok-1')).resolves.toEqual({
      id: 'u-2',
    });
  });
});
