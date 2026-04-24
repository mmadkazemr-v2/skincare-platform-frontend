export const cache = {
    set(key: string, value: any) {
        localStorage.setItem(key, JSON.stringify(value));
    },
    get<T>(key: string): T | null {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
    },
    remove(key: string) {
        localStorage.removeItem(key);
    }
};
