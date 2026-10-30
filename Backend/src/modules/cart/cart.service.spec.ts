import { Test, TestingModule } from '@nestjs/testing';
import { CartService } from './cart.service';
import { PrismaService } from '../../prisma/prisma.service';

describe('CartService', () => {
  let service: CartService;
  const prismaMock = {
    cartItem: {
      count: jest.fn(),
      create: jest.fn(),
      delete: jest.fn(),
      deleteMany: jest.fn(),
      findFirst: jest.fn(),
      findMany: jest.fn(),
    },
    course: { findUnique: jest.fn() },
    enrollment: { findFirst: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [CartService, { provide: PrismaService, useValue: prismaMock }],
    }).compile();
    service = module.get<CartService>(CartService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('returns cart item count for a user', async () => {
    prismaMock.cartItem.count.mockResolvedValue(3);
    await expect(service.getCartItemCount('u-1')).resolves.toEqual({ count: 3 });
  });
});
