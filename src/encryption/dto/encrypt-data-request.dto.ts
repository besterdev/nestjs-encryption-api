import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class EncryptDataRequestDto {
  @ApiProperty({ example: 'hello world', maxLength: 2000, type: String })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  payload!: string;
}
