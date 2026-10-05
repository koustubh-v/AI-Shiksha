import { Test, TestingModule } from '@nestjs/testing';
import { TagsService } from './tags.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('TagsService', () => {
  let service: TagsService;
  const prismaMock = {
    tag: {
      create: jest.fn(),
      findMany: jest.fn(),
      findFirst: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [TagsService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<TagsService>(TagsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns tags from findAll', async () => {
    prismaMock.tag.findMany.mockResolvedValue([{ id: 't-1', name: 'nestjs' }]);
    await expect(service.findAll()).resolves.toEqual([{ id: 't-1', name: 'nestjs' }]);
  });
});
