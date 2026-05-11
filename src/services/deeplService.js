const deepl = require('deepl-node');
const { createTranslationCache } = require('../utils/translationCache');
const { makeMentionSafe } = require('../utils/mentionSafeText');

function createDeepLService(config) {
  const translator = new deepl.Translator(config.deeplApiKey);
  const cache = createTranslationCache(config.translationCacheTtlMs);

  async function translate(text, targetLanguage) {
    const trimmed = text.trim();
    if (!trimmed) return '';

    const cacheKey = `${targetLanguage.deepl}:${trimmed}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const options = {};
    if (config.deeplFormality && config.deeplFormality !== 'default') {
      options.formality = config.deeplFormality;
    }

    const result = await translator.translateText(trimmed, null, targetLanguage.deepl, options);
    const translatedText = makeMentionSafe(result.text || '');

    cache.set(cacheKey, translatedText);
    cache.cleanup();

    return translatedText;
  }

  return {
    translate
  };
}

module.exports = {
  createDeepLService
};
