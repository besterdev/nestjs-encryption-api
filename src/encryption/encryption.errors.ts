export class EncryptionCryptoError extends Error {
  constructor() {
    super('Encryption failed');
    this.name = 'EncryptionCryptoError';
  }
}

export class DecryptionCryptoError extends Error {
  constructor() {
    super('Decryption failed');
    this.name = 'DecryptionCryptoError';
  }
}
