import { Test, TestingModule } from '@nestjs/testing';
import { RazorpayController } from './razorpay.controller';
import { RazorpayService } from './razorpay.service';

describe('RazorpayController', () => {
  let controller: RazorpayController;
  const serviceMock = {
    getSettings: jest.fn(),
    updateSettings: jest.fn(),
    createOrder: jest.fn(),
    verifyPayment: jest.fn(),
    getTransactions: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RazorpayController],
      providers: [{ provide: RazorpayService, useValue: serviceMock }],
    }).compile();

    controller = module.get<RazorpayController>(RazorpayController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
