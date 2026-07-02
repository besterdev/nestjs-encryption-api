import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EncryptionService } from './encryption/encryption.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        {
          provide: EncryptionService,
          useValue: {
            encryptPayload: () => ({
              data1: 'encrypted-key',
              data2: 'encrypted-payload',
            }),
            decryptPayload: () => ({ payload: 'hello world' }),
          },
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });

  describe('getEncryptData', () => {
    it('returns success envelope with data1 and data2', () => {
      expect(appController.getEncryptData({ payload: 'hello world' })).toEqual({
        successful: true,
        error_code: '',
        data: {
          data1: 'encrypted-key',
          data2: 'encrypted-payload',
        },
      });
    });
  });

  describe('getDecryptData', () => {
    it('returns success envelope with payload', () => {
      expect(
        appController.getDecryptData({
          data1: 'encrypted-key',
          data2: 'encrypted-payload',
        }),
      ).toEqual({
        successful: true,
        error_code: '',
        data: { payload: 'hello world' },
      });
    });
  });
});
