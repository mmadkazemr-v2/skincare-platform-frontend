export interface IPipelineMiddleware<TContext> {
  execute(context: TContext, next: () => Promise<void>): Promise<void>;
}

export class Pipeline<TContext> {
  private middlewares: IPipelineMiddleware<TContext>[] = [];

  use(middleware: IPipelineMiddleware<TContext>): this {
    this.middlewares.push(middleware);
    return this;
  }

  async execute(context: TContext): Promise<void> {
    let index = 0;

    const next = async (): Promise<void> => {
      if (index >= this.middlewares.length) {
        return;
      }

      const middleware = this.middlewares[index++];
      await middleware.execute(context, next);
    };

    await next();
  }
}
