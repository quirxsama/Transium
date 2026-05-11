function protectEveryoneMentions(text) {
  return text
    .replace(/@everyone/g, '@\u200beveryone')
    .replace(/@here/g, '@\u200bhere');
}

function stripReplyMentionPrefix(text) {
  return text.replace(/^<@!?(\d+)>\s*/, '');
}

function getTranslatableMessageContent(message) {
  const content = message.cleanContent || message.content || '';
  return stripReplyMentionPrefix(content).trim();
}

function makeMentionSafe(text) {
  return protectEveryoneMentions(text);
}

module.exports = {
  getTranslatableMessageContent,
  makeMentionSafe
};
