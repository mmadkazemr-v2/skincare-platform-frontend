export const QUERY_KEYS = {
  diseases: ['diseases'] as const,
  disease: (id: string) => ['diseases', id] as const,
  treatments: ['treatments'] as const,
  treatment: (id: string) => ['treatments', id] as const,
  clients: ['clients'] as const,
  client: (id: string) => ['clients', id] as const,
  products: ['products'] as const,
  product: (id: string) => ['products', id] as const,
} as const;

export const STALE_TIME = {
  short: 1000 * 30,
  medium: 1000 * 60,
  long: 1000 * 60 * 5,
  infinite: Infinity,
} as const;
