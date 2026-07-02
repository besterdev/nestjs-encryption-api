import { Injectable, OnModuleInit } from '@nestjs/common';
import {
  constants,
  createCipheriv,
  createDecipheriv,
  privateEncrypt,
  publicDecrypt,
  randomBytes,
} from 'crypto';
import {
  DecryptionCryptoError,
  EncryptionCryptoError,
} from './encryption.errors';

@Injectable()
export class EncryptionService implements OnModuleInit {
  private readonly aesAlgorithm = 'aes-256-gcm';
  private publicKey!: string;
  private privateKey!: string;

  onModuleInit() {
    this.publicKey = this.loadPem('RSA_PUBLIC_KEY');
    this.privateKey = this.loadPem('RSA_PRIVATE_KEY');
  }

  encryptPayload(payload: string): { data1: string; data2: string } {
    try {
      const aesKey = randomBytes(32);
      const data2 = this.aesEncrypt(payload, aesKey);
      const data1 = privateEncrypt(
        {
          key: this.privateKey,
          padding: constants.RSA_PKCS1_PADDING,
        },
        aesKey,
      ).toString('base64');

      return { data1, data2 };
    } catch {
      throw new EncryptionCryptoError();
    }
  }

  decryptPayload(data1: string, data2: string): { payload: string } {
    try {
      const aesKey = publicDecrypt(
        {
          key: this.publicKey,
          padding: constants.RSA_PKCS1_PADDING,
        },
        Buffer.from(data1, 'base64'),
      );
      const payload = this.aesDecrypt(data2, aesKey);

      return { payload };
    } catch {
      throw new DecryptionCryptoError();
    }
  }

  private loadPem(envVar: string): string {
    const value = process.env[envVar];
    if (!value) {
      throw new Error(`Missing environment variable: ${envVar}`);
    }

    return value.replace(/\\n/g, '\n');
  }

  private aesEncrypt(plainText: string, key: Buffer): string {
    const iv = randomBytes(16);
    const cipher = createCipheriv(this.aesAlgorithm, key, iv);
    const encrypted = Buffer.concat([
      cipher.update(plainText, 'utf8'),
      cipher.final(),
    ]);
    const authTag = cipher.getAuthTag();

    return Buffer.concat([iv, authTag, encrypted]).toString('base64');
  }

  private aesDecrypt(encryptedData: string, key: Buffer): string {
    const buffer = Buffer.from(encryptedData, 'base64');
    const iv = buffer.subarray(0, 16);
    const authTag = buffer.subarray(16, 32);
    const encrypted = buffer.subarray(32);
    const decipher = createDecipheriv(this.aesAlgorithm, key, iv);
    decipher.setAuthTag(authTag);

    return Buffer.concat([
      decipher.update(encrypted),
      decipher.final(),
    ]).toString('utf8');
  }
}
