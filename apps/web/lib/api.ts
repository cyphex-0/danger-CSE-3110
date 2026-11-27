export interface ApiFetchOptions extends RequestInit {
  skipAuthRefresh?: boolean;
  timeoutMs?: number;
}

export class ApiError extends Error {
  statusCode: number;
  data: any;

  constructor(message: string, statusCode: number, data?: any) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.data = data;
  }
}

export function resolveApiUrl(endpoint: string): string {
  return endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
}

/**
 * Frontend-only stub: backend has been removed.
 * Never performs network requests.
 */
export async function apiFetch<T = any>(
  _endpoint: string,
  _options: ApiFetchOptions = {}
): Promise<T> {
  return null as T;
}
