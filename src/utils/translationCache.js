function createTranslationCache(ttlMs) {
  const cache = new Map();

  function get(key) {
    const cached = cache.get(key);
    if (!cached) return null;

    if (Date.now() > cached.expiresAt) {
      cache.delete(key);
      return null;
    }

    return cached.value;
  }

  function set(key, value) {
    cache.set(key, {
      value,
      expiresAt: Date.now() + ttlMs
    });
  }

  function cleanup() {
    const now = Date.now();
    for (const [key, cached] of cache.entries()) {
      if (now > cached.expiresAt) cache.delete(key);
    }
  }

  return {
    get,
    set,
    cleanup
  };
}

module.exports = {
  createTranslationCache
};
