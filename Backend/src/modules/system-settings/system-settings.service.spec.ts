import { Test, TestingModule } from '@nestjs/testing';
import { SystemSettingsService } from './system-settings.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('SystemSettingsService', () => {
  let service: SystemSettingsService;
  const prismaMock = {
    systemSetting: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      upsert: jest.fn(),
    },
    $transaction: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SystemSettingsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<SystemSettingsService>(SystemSettingsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns franchise-specific terms when present', async () => {
    prismaMock.systemSetting.findUnique.mockResolvedValueOnce({
      key: 'terms_and_conditions__fr-1',
      value: 'Franchise Terms',
    });
    await expect(service.getTerms('fr-1')).resolves.toEqual({
      content: 'Franchise Terms',
    });
  });

  it('falls back to global terms when franchise terms are missing', async () => {
    prismaMock.systemSetting.findUnique
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({
        key: 'terms_and_conditions',
        value: 'Global Terms',
      });
    await expect(service.getTerms('fr-1')).resolves.toEqual({
      content: 'Global Terms',
    });
  });

  it('maps franchise server info keys to structured object', async () => {
    prismaMock.systemSetting.findMany.mockResolvedValue([
      { key: 'franchise_server_ip', value: '1.2.3.4' },
      { key: 'franchise_server_cname', value: 'app.example.com' },
    ]);
    await expect(service.getFranchiseServerInfo()).resolves.toEqual({
      ip: '1.2.3.4',
      cname: 'app.example.com',
      instructions: '',
    });
  });

  it('updates franchise server info in a transaction', async () => {
    prismaMock.systemSetting.upsert.mockReturnValue({});
    prismaMock.$transaction.mockResolvedValue([]);
    const res = await service.updateFranchiseServerInfo({
      ip: '1.2.3.4',
      cname: 'lms.example.com',
      instructions: 'Point A record',
    });
    expect(res).toEqual({ success: true });
    expect(prismaMock.$transaction).toHaveBeenCalledTimes(1);
  });
});
