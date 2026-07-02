import { ApiProperty } from '@nestjs/swagger';

export class EncryptDataResponseDataDto {
  @ApiProperty({ type: String })
  data1!: string;

  @ApiProperty({ type: String })
  data2!: string;
}

export class DecryptDataResponseDataDto {
  @ApiProperty({ type: String })
  payload!: string;
}

export class ApiResponseDto<T> {
  @ApiProperty({ type: Boolean })
  successful!: boolean;

  @ApiProperty({ type: String })
  error_code!: string;

  data!: T | null;
}
