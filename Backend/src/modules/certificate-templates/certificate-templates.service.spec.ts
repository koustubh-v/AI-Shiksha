import { Test, TestingModule } from '@nestjs/testing';
import { CertificateTemplatesService } from './certificate-templates.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('CertificateTemplatesService', () => {
  let service: CertificateTemplatesService;
  const prismaMock = {
    certificateTemplate: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      updateMany: jest.fn(),
      delete: jest.fn(),
    },
    course: { count: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [CertificateTemplatesService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<CertificateTemplatesService>(CertificateTemplatesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('lists templates for a franchise', async () => {
    prismaMock.certificateTemplate.findMany.mockResolvedValue([{ id: 'tpl-1' }]);
    await expect(service.findAll('fr-1')).resolves.toEqual([{ id: 'tpl-1' }]);
  });
});
