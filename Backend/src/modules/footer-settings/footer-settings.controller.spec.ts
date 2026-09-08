import { Test, TestingModule } from '@nestjs/testing';
import { FooterSettingsController } from './footer-settings.controller';
import { FooterSettingsService } from './footer-settings.service';

describe('FooterSettingsController', () => {
  let controller: FooterSettingsController;
  const serviceMock = {
    getSettings: jest.fn(),
    updateSettings: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FooterSettingsController],
      providers: [{ provide: FooterSettingsService, useValue: serviceMock }],
    }).compile();

    controller = module.get<FooterSettingsController>(FooterSettingsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
