import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DecryptDataRequestDto {
  @ApiProperty({ type: String })
  @IsString()
  @IsNotEmpty()
  data1!: string;

  @ApiProperty({ type: String })
  @IsString()
  @IsNotEmpty()
  data2!: string;
}
