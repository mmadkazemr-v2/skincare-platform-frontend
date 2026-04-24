export type PipelineContext = {
    request: any;
    type: "command" | "query";
};

export type PipelineHandler = (
    ctx: PipelineContext,
    next: () => Promise<any>
) => Promise<any>;

export class Pipeline {
    private middlewares: PipelineHandler[] = [];

    use(middleware: PipelineHandler) {
        this.middlewares.push(middleware);
    }

    async execute(ctx: PipelineContext, final: () => Promise<any>) {
        let index = -1;

        const runner = async (i: number): Promise<any> => {
            if (i <= index) throw new Error("Pipeline repeated next() call");
            index = i;

            const middleware = this.middlewares[i];
            if (middleware) {
                return middleware(ctx, () => runner(i + 1));
            }

            return final();
        };

        return runner(0);
    }
}

export const pipeline = new Pipeline();
