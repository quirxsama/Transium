function createCooldown(defaultCooldownMs) {
  const entries = new Map();

  function isLimited(key, cooldownMs = defaultCooldownMs) {
    const now = Date.now();
    const previous = entries.get(key) || 0;

    if (now - previous < cooldownMs) {
      return true;
    }

    entries.set(key, now);
    return false;
  }

  function cleanup(maxAgeMs = defaultCooldownMs * 3) {
    const now = Date.now();
    for (const [key, timestamp] of entries.entries()) {
      if (now - timestamp > maxAgeMs) entries.delete(key);
    }
  }

  return {
    isLimited,
    cleanup
  };
}

module.exports = {
  createCooldown
};
