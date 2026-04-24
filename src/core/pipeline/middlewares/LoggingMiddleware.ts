import { PipelineHandler } from "../Pipeline";
import { logger } from "../../logging/logger";

export const LoggingMiddleware: PipelineHandler = async (ctx, next) => {
    logger.info("Request:", ctx);

    const result = await next();

    logger.info("Response:", result);
    return result;
};
