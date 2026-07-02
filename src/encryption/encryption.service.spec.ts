import { setTestRsaKeys } from '../../test/test-keys';
import { EncryptionService } from './encryption.service';

describe('EncryptionService', () => {
  let service: EncryptionService;

  beforeEach(() => {
    setTestRsaKeys();
    service = new EncryptionService();
    service.onModuleInit();
  });

  it('encrypts and decrypts payload round-trip', () => {
    const plainText = 'hello world';
    const encrypted = service.encryptPayload(plainText);
    const decrypted = service.decryptPayload(encrypted.data1, encrypted.data2);

    expect(decrypted.payload).toBe(plainText);
  });

  it('throws when RSA keys are missing', () => {
    delete process.env.RSA_PUBLIC_KEY;
    delete process.env.RSA_PRIVATE_KEY;

    const uninitializedService = new EncryptionService();
    expect(() => uninitializedService.onModuleInit()).toThrow(
      'Missing environment variable: RSA_PUBLIC_KEY',
    );
  });
});
