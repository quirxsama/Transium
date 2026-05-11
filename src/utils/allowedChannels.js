const { config } = require('../config');

function isAllowedChannel(channelId) {
  if (config.allowedChannelIds.length === 0) return true;
  return config.allowedChannelIds.includes(channelId);
}

module.exports = {
  isAllowedChannel
};
