import { Test, TestingModule } from '@nestjs/testing';
import { CertificatesService } from './certificates.service';
import { PrismaService } from '../../prisma/prisma.service';
import { PdfGeneratorService } from './pdf-generator.service';

describe('CertificatesService', () => {
  let service: CertificatesService;
  const prismaMock = {
    certificate: { findFirst: jest.fn(), findMany: jest.fn() },
    enrollment: { findUnique: jest.fn() },
  };
  const pdfMock = { generateCertificate: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CertificatesService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: PdfGeneratorService, useValue: pdfMock },
      ],
    }).compile();
    service = module.get<CertificatesService>(CertificatesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('lists formatted certificates for a student', async () => {
    prismaMock.certificate.findMany.mockResolvedValue([
      {
        id: 'cert-1',
        certificate_number: 'CERT-001',
        issued_at: new Date('2026-09-01'),
        course: {
          id: 'c-1',
          title: 'Intro to AI',
          slug: 'intro-to-ai',
          thumbnail_url: null,
          instructor: { user: { name: 'Dr. Rao' } },
        },
        user: { name: 'Alice', email: 'alice@example.com' },
      },
    ]);
    const res = await service.getMyCertificates('u-1');
    expect(res).toHaveLength(1);
    expect(res[0].id).toBe('cert-1');
  });
});
