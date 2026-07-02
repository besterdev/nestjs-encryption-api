# NestJS Encryption API

A REST API built with [NestJS](https://nestjs.com) that encrypts and decrypts data using hybrid **RSA + AES** encryption.

## Features

- Hybrid encryption: AES-256-GCM for payload, RSA for key wrapping
- Envelope-style API responses (`successful`, `error_code`, `data`)
- Request validation with `class-validator`
- Swagger UI at `/api`
- Environment-based RSA key configuration via `.env`

## Encryption Flow

### Encrypt (`POST /get-encrypt-data`)

1. Validate `payload` (required, 1–2000 characters)
2. Generate a random 32-byte AES key
3. Encrypt `payload` with AES → `data2`
4. Encrypt AES key with RSA **private key** → `data1`
5. Return `data1` and `data2`

### Decrypt (`POST /get-decrypt-data`)

1. Validate `data1` and `data2` (both required)
2. Decrypt `data1` with RSA **public key** → recover AES key
3. Decrypt `data2` with AES key → `payload`
4. Return `payload`

## API Reference

All endpoints return HTTP `200` with an envelope response.

### `POST /get-encrypt-data`

**Request**

```json
{
  "payload": "hello world"
}
```

**Success response**

```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "data1": "<base64 RSA-encrypted AES key>",
    "data2": "<base64 AES-encrypted payload>"
  }
}
```

### `POST /get-decrypt-data`

**Request**

```json
{
  "data1": "<base64 from encrypt response>",
  "data2": "<base64 from encrypt response>"
}
```

**Success response**

```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "payload": "hello world"
  }
}
```

### Error response

```json
{
  "successful": false,
  "error_code": "VALIDATION_ERROR",
  "data": null
}
```

| Error code | Description |
| --- | --- |
| `""` | Success |
| `VALIDATION_ERROR` | Invalid or missing request fields |
| `ENCRYPTION_ERROR` | Encryption operation failed |
| `DECRYPTION_ERROR` | Decryption operation failed |

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

```bash
npm install
# or
yarn install
```

### Environment variables

Copy the example env file and set your RSA keys:

```bash
cp .env.example .env
```

| Variable | Description |
| --- | --- |
| `RSA_PUBLIC_KEY` | RSA public key in PEM format |
| `RSA_PRIVATE_KEY` | RSA private key in PEM format |
| `PORT` | Server port (default: `3000`) |

Generate key pairs at [cryptotools.net/rsagen](https://cryptotools.net/rsagen). Store PEM keys as single-line values with `\n` for line breaks:

```env
RSA_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----\n...\n-----END PUBLIC KEY-----"
RSA_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
```

### Run

```bash
# development (watch mode)
npm run start:dev

# production
npm run build
npm run start:prod
```

### Swagger

Open [http://localhost:3000/api](http://localhost:3000/api) after starting the server.

### Example (curl)

```bash
# Encrypt
curl -X POST http://localhost:3000/get-encrypt-data \
  -H "Content-Type: application/json" \
  -d '{"payload":"hello world"}'

# Decrypt (use data1 and data2 from the encrypt response)
curl -X POST http://localhost:3000/get-decrypt-data \
  -H "Content-Type: application/json" \
  -d '{"data1":"<data1>","data2":"<data2>"}'
```

## Project Structure

```
src/
├── app.controller.ts          # HTTP endpoints
├── app.module.ts              # App module (ConfigModule, providers)
├── main.ts                    # Bootstrap, Swagger, validation pipe
└── encryption/
    ├── encryption.service.ts  # RSA + AES encrypt/decrypt logic
    ├── api-response.helper.ts # Envelope response helpers
    ├── error-codes.ts         # Error code constants
    ├── encryption.errors.ts   # Crypto error classes
    ├── validation-exception.filter.ts
    └── dto/                   # Request/response DTOs
test/
└── test-keys.ts               # RSA keys for unit tests
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run start:dev` | Start in watch mode |
| `npm run build` | Compile TypeScript |
| `npm run start:prod` | Run compiled app |
| `npm run test` | Unit tests |
| `npm run test:cov` | Test coverage |
| `npm run lint` | ESLint |

## Tech Stack

- NestJS 11
- `@nestjs/config` — `.env` loading
- `@nestjs/swagger` — API documentation
- `class-validator` / `class-transformer` — request validation
- Node.js `crypto` — AES-256-GCM + RSA (PKCS#1)

## License

UNLICENSED
