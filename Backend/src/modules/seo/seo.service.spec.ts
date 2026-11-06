import { Test, TestingModule } from '@nestjs/testing';
import { SeoService } from './seo.service';
import { PrismaService } from '../../prisma/prisma.service';
import { FranchisesService } from '../franchises/franchises.service';

describe('SeoService', () => {
  let service: SeoService;
  const prismaMock = {
    category: { findMany: jest.fn() },
    course: { findMany: jest.fn() },
  };
  const franchisesMock = {
    getBrandingByDomain: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SeoService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: FranchisesService, useValue: franchisesMock },
      ],
    }).compile();
    service = module.get<SeoService>(SeoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
