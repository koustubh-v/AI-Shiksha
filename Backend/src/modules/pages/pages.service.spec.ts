import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PagesService } from './pages.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('PagesService', () => {
  let service: PagesService;
  const prismaMock = {
    franchise: { findFirst: jest.fn() },
    page: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      upsert: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PagesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<PagesService>(PagesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns empty list when no franchise can be resolved', async () => {
    prismaMock.franchise.findFirst.mockResolvedValue(null);
    await expect(service.findAll(null)).resolves.toEqual([]);
  });

  it('throws NotFoundException when page slug does not exist', async () => {
    prismaMock.page.findUnique.mockResolvedValue(null);
    await expect(service.findBySlug('fr-1', 'about')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('upserts page for a resolved franchise', async () => {
    const payload = {
      slug: 'privacy',
      title: 'Privacy Policy',
      content: 'Content',
      is_published: true,
    };
    prismaMock.page.upsert.mockResolvedValue({
      franchise_id: 'fr-1',
      ...payload,
    });
    const res = await service.upsertPage('fr-1', payload);
    expect(res.slug).toBe('privacy');
    expect(prismaMock.page.upsert).toHaveBeenCalledTimes(1);
  });
});
