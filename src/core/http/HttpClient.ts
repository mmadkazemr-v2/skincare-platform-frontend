import { httpConfig } from './config';
import { HttpError, NetworkError, TimeoutError } from './errors';
  import { InterceptorManager } from './interceptors';

export interface HttpClientConfig {
  baseURL?: string;
  timeout?: number;
  headers?: Record<string, string>;
}

export interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean>;
  timeout?: number;
}

export class HttpClient {
  private config: HttpClientConfig;
  private interceptors: InterceptorManager;

  constructor(config: HttpClientConfig = {}) {
    this.config = { ...httpConfig, ...config };
    this.interceptors = new InterceptorManager();
  }

  getInterceptors(): InterceptorManager {
    return this.interceptors;
  }

  private buildURL(endpoint: string, params?: Record<string, string | number | boolean>): string {
    const url = new URL(endpoint, this.config.baseURL);
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, String(value));
      });
    }

    return url.toString();
  }

  private async executeRequest<T>(
    url: string,
    options: RequestOptions = {}
  ): Promise<T> {
    const { params, timeout = this.config.timeout, ...fetchOptions } = options;

    const finalURL = this.buildURL(url, params);

    let config: RequestInit = {
      ...fetchOptions,
      headers: {
        ...this.config.headers,
        ...fetchOptions.headers,
      },
    };

    try {
      config = await this.interceptors.executeRequestInterceptors(config);
    } catch (error) {
      await this.interceptors.handleRequestError(error as Error);
      throw error;
    }

    const controller = new AbortController();
    const timeoutId = timeout ? setTimeout(() => controller.abort(), timeout) : null;

    try {
      const response = await fetch(finalURL, {
        ...config,
        signal: controller.signal,
      });

      if (timeoutId) clearTimeout(timeoutId);

      const processedResponse = await this.interceptors.executeResponseInterceptors(response);

      if (!processedResponse.ok) {
        const errorData = await processedResponse.json().catch(() => ({}));
        throw new HttpError(
          errorData.message || 'Request failed',
          processedResponse.status,
          errorData
        );
      }

      return processedResponse.json();
    } catch (error) {
      if (timeoutId) clearTimeout(timeoutId);

      if (error instanceof Error && error.name === 'AbortError') {
        throw new TimeoutError();
      }

      if (error instanceof HttpError) {
        await this.interceptors.handleResponseError(error);
        throw error;
      }

      const networkError = new NetworkError();
      await this.interceptors.handleResponseError(networkError);
      throw networkError;
    }
  }

  async get<T>(url: string, options?: RequestOptions): Promise<T> {
    return this.executeRequest<T>(url, { ...options, method: 'GET' });
  }

  async post<T>(url: string, data?: unknown, options?: RequestOptions): Promise<T> {
    return this.executeRequest<T>(url, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(url: string, data?: unknown, options?: RequestOptions): Promise<T> {
    return this.executeRequest<T>(url, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async patch<T>(url: string, data?: unknown, options?: RequestOptions): Promise<T> {
    return this.executeRequest<T>(url, {
      ...options,
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(url: string, options?: RequestOptions): Promise<T> {
    return this.executeRequest<T>(url, { ...options, method: 'DELETE' });
  }
}

export const httpClient = new HttpClient();
