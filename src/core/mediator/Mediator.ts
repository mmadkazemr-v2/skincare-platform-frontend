import { pipeline } from "../pipeline/Pipeline";
import {Handler} from "@/src/core/mediator/types";

class Mediator {
    private handlers = new Map<string, Handler<any, any>>();

    register<TRequest, TResponse>(
        key: string,
        handler: Handler<TRequest, TResponse>
    ) {
        this.handlers.set(key, handler);
    }

    async send<TResponse>(key: string, request: any): Promise<TResponse> {
        const handler = this.handlers.get(key);
        if (!handler) throw new Error(`No handler registered for ${key}`);

        return pipeline.execute(
            { request, type: "command" },
            () => handler(request)
        );
    }
}

export const mediator = new Mediator();
