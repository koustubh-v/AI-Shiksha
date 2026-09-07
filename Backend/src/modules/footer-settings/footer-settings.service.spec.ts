import { Test, TestingModule } from '@nestjs/testing';
import { FooterSettingsService } from './footer-settings.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('FooterSettingsService', () => {
  let service: FooterSettingsService;
  const prismaMock = {
    franchise: { findFirst: jest.fn() },
    footerSetting: { findUnique: jest.fn(), upsert: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FooterSettingsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<FooterSettingsService>(FooterSettingsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns default footer settings when no franchise exists', async () => {
    prismaMock.franchise.findFirst.mockResolvedValue(null);
    const result = await service.getSettings(null);
    expect(result.franchise_id).toBeNull();
    expect(result.show_support_section).toBe(true);
    expect(result.menus).toEqual([]);
  });

  it('returns default footer settings when franchise has no saved row', async () => {
    prismaMock.footerSetting.findUnique.mockResolvedValue(null);
    const result = await service.getSettings('fr-1');
    expect(result.franchise_id).toBe('fr-1');
    expect(result.social_links).toEqual([]);
  });

  it('returns stored settings when present', async () => {
    const saved = { franchise_id: 'fr-1', site_title: 'AI Shiksha' };
    prismaMock.footerSetting.findUnique.mockResolvedValue(saved);
    await expect(service.getSettings('fr-1')).resolves.toEqual(saved);
  });

  it('throws when updating settings without a system franchise', async () => {
    prismaMock.franchise.findFirst.mockResolvedValue(null);
    await expect(service.updateSettings(null, {})).rejects.toThrow(
      'System franchise not set up yet',
    );
  });
});
