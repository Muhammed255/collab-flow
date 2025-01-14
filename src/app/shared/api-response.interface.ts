export interface ApiResponseMessage {
  message: string;
}

export interface ApiResponse<T> extends ApiResponseMessage {
  result: T;
}