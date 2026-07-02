import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import { DataDto, DataResponseDto } from './encryption/dto/data.dto';
import { EncryptionService } from './encryption/encryption.service';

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
  @ApiOperation({ summary: 'Encrypt data' })
  getEncryptData(@Body() body: DataDto): DataResponseDto {
    return { data: this.encryptionService.encrypt(body.data) };
  }

  @Post('get-decrypt-data')
  @ApiOperation({ summary: 'Decrypt data' })
  getDecryptData(@Body() body: DataDto): DataResponseDto {
    return { data: this.encryptionService.decrypt(body.data) };
  }
}
