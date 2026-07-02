import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import { apiFailure, apiSuccess } from './encryption/api-response.helper';
import {
  ApiResponseDto,
  DecryptDataResponseDataDto,
  EncryptDataResponseDataDto,
} from './encryption/dto/api-response.dto';
import { DecryptDataRequestDto } from './encryption/dto/decrypt-data-request.dto';
import { EncryptDataRequestDto } from './encryption/dto/encrypt-data-request.dto';
import {
  DecryptionCryptoError,
  EncryptionCryptoError,
} from './encryption/encryption.errors';
import { EncryptionService } from './encryption/encryption.service';
import { ErrorCode } from './encryption/error-codes';

@ApiTags('encryption')
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly encryptionService: EncryptionService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('get-encrypt-data')
  @HttpCode(200)
  @ApiOperation({ summary: 'Encrypt data' })
  getEncryptData(
    @Body() body: EncryptDataRequestDto,
  ): ApiResponseDto<EncryptDataResponseDataDto> {
    try {
      const result = this.encryptionService.encryptPayload(body.payload);
      return apiSuccess(result);
    } catch (error) {
      if (error instanceof EncryptionCryptoError) {
        return apiFailure(ErrorCode.ENCRYPTION_ERROR);
      }
      throw error;
    }
  }

  @Post('get-decrypt-data')
  @HttpCode(200)
  @ApiOperation({ summary: 'Decrypt data' })
  getDecryptData(
    @Body() body: DecryptDataRequestDto,
  ): ApiResponseDto<DecryptDataResponseDataDto> {
    try {
      const result = this.encryptionService.decryptPayload(
        body.data1,
        body.data2,
      );
      return apiSuccess(result);
    } catch (error) {
      if (error instanceof DecryptionCryptoError) {
        return apiFailure(ErrorCode.DECRYPTION_ERROR);
      }
      throw error;
    }
  }
}
