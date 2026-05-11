const MAX_DISCORD_MESSAGE_LENGTH = 2000;

function formatTranslation(language, translatedText) {
  return `${language.flag} ${translatedText}`;
}

function splitDiscordMessage(text, maxLength = MAX_DISCORD_MESSAGE_LENGTH) {
  if (text.length <= maxLength) return [text];

  const chunks = [];
  let remaining = text;

  while (remaining.length > maxLength) {
    let splitAt = remaining.lastIndexOf('\n', maxLength);
    if (splitAt < maxLength * 0.5) splitAt = remaining.lastIndexOf(' ', maxLength);
    if (splitAt < maxLength * 0.5) splitAt = maxLength;

    chunks.push(remaining.slice(0, splitAt).trimEnd());
    remaining = remaining.slice(splitAt).trimStart();
  }

  if (remaining) chunks.push(remaining);
  return chunks;
}

function buildTranslationMessages(language, translatedText) {
  const prefix = `${language.flag} `;
  const textLimit = MAX_DISCORD_MESSAGE_LENGTH - prefix.length;
  const chunks = splitDiscordMessage(translatedText, textLimit);

  return chunks.map((chunk) => `${prefix}${chunk}`);
}

module.exports = {
  formatTranslation,
  splitDiscordMessage,
  buildTranslationMessages
};
