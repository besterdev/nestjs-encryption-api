import { ApiProperty } from '@nestjs/swagger';

export class DataDto {
  @ApiProperty({ example: 'hello world' })
  data: string;
}

export class DataResponseDto {
  @ApiProperty()
  data: string;
}
