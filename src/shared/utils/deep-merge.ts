type DeepMergeObject = Record<string, unknown>;

export function deepMerge<T extends DeepMergeObject>(
  target: T,
  ...sources: Partial<T>[]
): T {
  if (!sources.length) return target;

  const source = sources.shift();
  if (!source) return target;

  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (isObject(source[key])) {
        if (!target[key]) Object.assign(target, { [key]: {} });
        deepMerge(target[key] as DeepMergeObject, source[key] as DeepMergeObject);
      } else {
        Object.assign(target, { [key]: source[key] });
      }
    }
  }

  return deepMerge(target, ...sources);
}

function isObject(item: unknown): item is DeepMergeObject {
  return item !== null && typeof item === 'object' && !Array.isArray(item);
}
