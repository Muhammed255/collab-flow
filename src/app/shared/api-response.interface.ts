/**
 * Standard API response structure from the backend
 * All endpoints return: { message: string, status: boolean, data: T }
 * The ResponseTransformInterceptor transforms controller responses to this format
 */
export interface ApiResponse<T> {
  status: boolean;
  message: string;
  data: T;
}