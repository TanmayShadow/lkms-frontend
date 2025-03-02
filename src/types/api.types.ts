export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ApiRequestConfig {
  endpoint: string;
  method?: HttpMethod;
  body?: any;
  headers?: Record<string, string>;
}

export interface ApiResponse {
  data: any;
  status: number | string;
  success: boolean;
  message?: string;
  metadata?:any;
}