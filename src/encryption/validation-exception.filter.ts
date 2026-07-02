import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
} from '@nestjs/common';
import { Response } from 'express';
import { apiFailure } from './api-response.helper';
import { ErrorCode } from './error-codes';

@Catch(BadRequestException)
export class ValidationExceptionFilter implements ExceptionFilter {
  catch(_exception: BadRequestException, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    response.status(200).json(apiFailure(ErrorCode.VALIDATION_ERROR));
  }
}
