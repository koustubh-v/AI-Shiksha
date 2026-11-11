import { Test, TestingModule } from '@nestjs/testing';
import { UploadController } from './upload.controller';
import { VideoCallbackController } from './video-callback.controller';
import { PrismaService } from '../../prisma/prisma.service';

describe('Upload controllers', () => {
  const prismaMock = {
    systemSetting: { findUnique: jest.fn(), upsert: jest.fn() },
  };

  it('initializes UploadController', async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UploadController],
    }).compile();
    expect(module.get<UploadController>(UploadController)).toBeDefined();
  });

  it('initializes VideoCallbackController', async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VideoCallbackController],
      providers: [{ provide: PrismaService, useValue: prismaMock }],
    }).compile();
    expect(module.get<VideoCallbackController>(VideoCallbackController)).toBeDefined();
  });
});
