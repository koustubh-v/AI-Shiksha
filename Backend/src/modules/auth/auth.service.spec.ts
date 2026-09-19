import { Test, TestingModule } from '@nestjs/testing';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { MailService } from '../mail/mail.service';

describe('AuthService', () => {
  let service: AuthService;
  const usersMock = {
    findOne: jest.fn(),
    findById: jest.fn(),
    create: jest.fn(),
    updateResetToken: jest.fn(),
    findByResetToken: jest.fn(),
    updatePasswordAndClearToken: jest.fn(),
  };
  const jwtMock = {
    sign: jest.fn().mockReturnValue('signed-token'),
  };
  const mailMock = {
    sendPasswordResetEmail: jest.fn(),
    sendResetPasswordEmail: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersMock },
        { provide: JwtService, useValue: jwtMock },
        { provide: MailService, useValue: mailMock },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns null from validateUser when user is not found', async () => {
    usersMock.findOne.mockResolvedValue(null);
    await expect(
      service.validateUser('nobody@example.com', 'secret'),
    ).resolves.toBeNull();
  });

  it('blocks franchise users from logging in on system domain', async () => {
    await expect(
      service.login({
        id: 'u-1',
        email: 'a@b.com',
        name: 'Alice',
        role: 'STUDENT',
        franchise_id: 'fr-1',
      }),
    ).rejects.toThrow('Please login via your Franchise URL');
  });

  it('signs a JWT on login with matching franchise origin', async () => {
    const res = await service.login(
      {
        id: 'u-1',
        email: 'a@b.com',
        name: 'Alice',
        role: 'STUDENT',
        franchise_id: 'fr-1',
      },
      'fr-1',
    );
    expect(res.access_token).toBe('signed-token');
    expect(jwtMock.sign).toHaveBeenCalledTimes(1);
  });
});
