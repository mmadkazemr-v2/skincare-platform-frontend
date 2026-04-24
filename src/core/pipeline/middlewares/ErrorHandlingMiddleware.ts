import { PipelineHandler } from "../Pipeline";

export const ErrorHandlingMiddleware: PipelineHandler = async (ctx, next) => {
    try {
        return await next();
    } catch (err: any) {
        return {
            success: false,
            error: err.message ?? "Unknown error",
            status: err.status ?? 500
        };
    }
};
