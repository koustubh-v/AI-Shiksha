import { Test, TestingModule } from '@nestjs/testing';
import { PdfGeneratorService } from './pdf-generator.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('PdfGeneratorService', () => {
  let service: PdfGeneratorService;
  const prismaMock = {
    certificate: { findUnique: jest.fn() },
    enrollment: { findUnique: jest.fn() },
    quizSubmission: { findMany: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [PdfGeneratorService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<PdfGeneratorService>(PdfGeneratorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('throws when certificate record is missing', async () => {
    prismaMock.certificate.findUnique.mockResolvedValue(null);
    await expect(service.generateCertificatePDF('missing-id')).rejects.toThrow();
  });
});
