require('dotenv').config();

function parseList(value) {
  if (!value) return [];
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

const config = {
  discordToken: process.env.DISCORD_TOKEN,
  discordClientId: process.env.DISCORD_CLIENT_ID,
  discordGuildId: process.env.DISCORD_GUILD_ID || null,
  deeplApiKey: process.env.DEEPL_API_KEY,
  deeplFormality: process.env.DEEPL_FORMALITY || 'default',
  allowedChannelIds: parseList(process.env.ALLOWED_CHANNEL_IDS),
  autoTranslateStoreFile: process.env.AUTO_TRANSLATE_STORE_FILE || 'data/autotranslate.json',
  reactionCooldownMs: parseNumber(process.env.REACTION_COOLDOWN_MS, 5000),
  autoTranslateCooldownMs: parseNumber(process.env.AUTO_TRANSLATE_COOLDOWN_MS, 1500),
  translationCacheTtlMs: parseNumber(process.env.TRANSLATION_CACHE_TTL_MS, 300000)
};

function validateRuntimeConfig() {
  const missing = [];
  if (!config.discordToken) missing.push('DISCORD_TOKEN');
  if (!config.deeplApiKey) missing.push('DEEPL_API_KEY');

  if (missing.length > 0) {
    throw new Error(`Eksik ortam değişkenleri: ${missing.join(', ')}`);
  }
}

function validateCommandConfig() {
  const missing = [];
  if (!config.discordToken) missing.push('DISCORD_TOKEN');
  if (!config.discordClientId) missing.push('DISCORD_CLIENT_ID');

  if (missing.length > 0) {
    throw new Error(`Eksik ortam değişkenleri: ${missing.join(', ')}`);
  }
}

module.exports = {
  config,
  validateRuntimeConfig,
  validateCommandConfig
};
