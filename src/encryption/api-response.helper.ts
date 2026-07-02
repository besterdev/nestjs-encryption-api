import { ErrorCode } from './error-codes';

export interface ApiResponse<T> {
  successful: boolean;
  error_code: string;
  data: T | null;
}

export function apiSuccess<T>(data: T): ApiResponse<T> {
  return {
    successful: true,
    error_code: ErrorCode.SUCCESS,
    data,
  };
}

export function apiFailure(errorCode: string): ApiResponse<null> {
  return {
    successful: false,
    error_code: errorCode,
    data: null,
  };
}
