const { config } = require('../config');
const { isAllowedChannel } = require('../utils/allowedChannels');
const { createCooldown } = require('../utils/cooldown');
const { getLanguageByFlag } = require('../utils/flagLanguages');
const { getTranslatableMessageContent } = require('../utils/mentionSafeText');
const { buildTranslationMessages } = require('../services/translationFormatter');

const reactionCooldown = createCooldown(config.reactionCooldownMs);

async function fetchPartial(reaction) {
  if (reaction.partial) await reaction.fetch();
  if (reaction.message.partial) await reaction.message.fetch();
}

module.exports = async function handleMessageReactionAdd(reaction, user, { translator }) {
  if (user.bot) return;

  try {
    await fetchPartial(reaction);
  } catch (error) {
    console.error('Reaction veya mesaj fetch edilemedi:', error);
    return;
  }

  const message = reaction.message;
  if (!message.guild || message.author?.bot) return;
  if (!isAllowedChannel(message.channelId)) return;

  const language = getLanguageByFlag(reaction.emoji.name);
  if (!language) return;

  const cooldownKey = `${user.id}:${message.id}:${language.key}`;
  if (reactionCooldown.isLimited(cooldownKey)) return;
  reactionCooldown.cleanup();

  const sourceText = getTranslatableMessageContent(message);
  if (!sourceText) {
    await message.reply({
      content: `${language.flag} Çevrilecek metin yok.`,
      allowedMentions: { parse: [] }
    }).catch(() => null);
    return;
  }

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
    console.error('Reaksiyon çeviri hatası:', error);
    await message.reply({
      content: `${language.flag} Çeviri başarısız oldu.`,
      allowedMentions: { parse: [] }
    }).catch(() => null);
  }
};
