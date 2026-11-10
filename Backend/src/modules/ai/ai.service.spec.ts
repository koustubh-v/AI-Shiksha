import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { AiService } from './ai.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('AiService', () => {
  let service: AiService;
  const prismaMock = {
    aIConversation: { create: jest.fn() },
    aIMessage: { createMany: jest.fn() },
    lesson: { findMany: jest.fn(), findUnique: jest.fn() },
    lessonEmbedding: { create: jest.fn(), deleteMany: jest.fn(), findMany: jest.fn() },
  };
  const configMock = { get: jest.fn().mockReturnValue('test-openai-key') };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AiService,
        { provide: PrismaService, useValue: prismaMock },
        { provide: ConfigService, useValue: configMock },
      ],
    }).compile();
    service = module.get<AiService>(AiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
