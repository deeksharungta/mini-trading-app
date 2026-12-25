interface Saved<Value> {
  loadedAt: number;
  value: Promise<Value>;
}

// Everyone who asks for the same thing within `maxAgeMs` shares one request.
export function remember<Key extends string, Value>(
  load: (key: Key) => Promise<Value>,
  maxAgeMs: number,
) {
  const saved = new Map<Key, Saved<Value>>();
  return (key: Key) => {
    const last = saved.get(key);
    if (last && Date.now() - last.loadedAt < maxAgeMs) return last.value;
    const value = load(key);
    saved.set(key, { loadedAt: Date.now(), value });
    value.catch(() => saved.delete(key));
    return value;
  };
}
