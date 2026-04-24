import { PipelineHandler } from "../Pipeline";

export const PerformanceMiddleware: PipelineHandler = async (ctx, next) => {
    const start = performance.now();

    const result = await next();

    const end = performance.now();

    console.log(`⏱ Pipeline took ${end - start}ms`, ctx.type);

    return result;
};
