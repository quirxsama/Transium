const { config } = require('../config');
const { isAllowedChannel } = require('../utils/allowedChannels');
const { createCooldown } = require('../utils/cooldown');
const { getTranslatableMessageContent } = require('../utils/mentionSafeText');
const { buildTranslationMessages } = require('../services/translationFormatter');

const autoTranslateCooldown = createCooldown(config.autoTranslateCooldownMs);

module.exports = async function handleMessageCreate(message, { translator, autoTranslateStore }) {
  if (!message.guild || message.author.bot) return;
  if (!isAllowedChannel(message.channelId)) return;
  if (message.content.startsWith('/')) return;

  const language = autoTranslateStore.get(message.author.id);
  if (!language) return;

  if (autoTranslateCooldown.isLimited(`${message.author.id}:${message.channelId}`)) return;
  autoTranslateCooldown.cleanup();

  const sourceText = getTranslatableMessageContent(message);
  if (!sourceText) return;

  try {
    const translatedText = await translator.translate(sourceText, language);
    if (!translatedText) return;

    const messages = buildTranslationMessages(language, translatedText);
    for (const content of messages) {
      await message.reply({
        content,
        allowedMentions: { parse: [] }
      });
    }
  } catch (error) {
    console.error('Otomatik çeviri hatası:', error);
    await message.reply({
      content: `${language.flag} Çeviri başarısız oldu.`,
      allowedMentions: { parse: [] }
    }).catch(() => null);
  }
};
