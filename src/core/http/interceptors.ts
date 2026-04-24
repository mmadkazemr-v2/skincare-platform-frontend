import { AxiosInstance } from "axios";

export function setupInterceptors(api: AxiosInstance) {

    api.interceptors.request.use((config) => {
        // TODO: inject JWT token from auth store
        return config;
    });

    api.interceptors.response.use(
        (response) => response,
        (error) => {
            const status = error.response?.status ?? 500;
            const message = error.response?.data?.message ?? "Unexpected error";

            return Promise.reject({ status, message });
        }
    );
}
