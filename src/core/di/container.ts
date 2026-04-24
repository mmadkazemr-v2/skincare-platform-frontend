class Container {
    private singletons = new Map<string, any>();

    register<T>(key: string, instance: T) {
        this.singletons.set(key, instance);
    }

    resolve<T>(key: string): T {
        const instance = this.singletons.get(key);
        if (!instance) throw new Error(`Dependency ${key} not found`);
        return instance;
    }
}

export const container = new Container();
