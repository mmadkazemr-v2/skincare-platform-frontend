export interface RequestInterceptor {
  onRequest?: (config: RequestInit) => RequestInit | Promise<RequestInit>;
  onRequestError?: (error: Error) => void | Promise<void>;
}

export interface ResponseInterceptor {
  onResponse?: (response: Response) => Response | Promise<Response>;
  onResponseError?: (error: Error) => void | Promise<void>;
}

export class InterceptorManager {
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];

  addRequestInterceptor(interceptor: RequestInterceptor): void {
    this.requestInterceptors.push(interceptor);
  }

  addResponseInterceptor(interceptor: ResponseInterceptor): void {
    this.responseInterceptors.push(interceptor);
  }

  async executeRequestInterceptors(config: RequestInit): Promise<RequestInit> {
    let finalConfig = config;
    for (const interceptor of this.requestInterceptors) {
      if (interceptor.onRequest) {
        finalConfig = await interceptor.onRequest(finalConfig);
      }
    }
    return finalConfig;
  }

  async executeResponseInterceptors(response: Response): Promise<Response> {
    let finalResponse = response;
    for (const interceptor of this.responseInterceptors) {
      if (interceptor.onResponse) {
        finalResponse = await interceptor.onResponse(finalResponse);
      }
    }
    return finalResponse;
  }

  async handleRequestError(error: Error): Promise<void> {
    for (const interceptor of this.requestInterceptors) {
      if (interceptor.onRequestError) {
        await interceptor.onRequestError(error);
      }
    }
  }

  async handleResponseError(error: Error): Promise<void> {
    for (const interceptor of this.responseInterceptors) {
      if (interceptor.onResponseError) {
        await interceptor.onResponseError(error);
      }
    }
  }
}
