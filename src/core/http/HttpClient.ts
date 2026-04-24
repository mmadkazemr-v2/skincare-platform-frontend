import axios from "axios";
import { ApiResponse } from "./ApiResponse";
import { setupInterceptors } from "./interceptors";
import { HttpConfig } from "./config";
import { HttpError } from "./errors";

class HttpClient {
    private api = axios.create({
        baseURL: HttpConfig.baseURL,
        timeout: HttpConfig.timeout
    });

    constructor() {
        setupInterceptors(this.api);
    }

    async get<T>(url: string): Promise<ApiResponse<T>> {
        try {
            const res = await this.api.get<T>(url);
            return { success: true, data: res.data, status: res.status };
        } catch (err: any) {
            return {
                success: false,
                error: err.message,
                status: err.status
            };
        }
    }

    async post<T>(url: string, body?: any): Promise<ApiResponse<T>> {
        try {
            const res = await this.api.post<T>(url, body);
            return { success: true, data: res.data, status: res.status };
        } catch (err: any) {
            return {
                success: false,
                error: err.message,
                status: err.status
            };
        }
    }
}

export const httpClient = new HttpClient();
