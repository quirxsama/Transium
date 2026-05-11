const { SlashCommandBuilder } = require('discord.js');
const { formatLanguageList } = require('../utils/flagLanguages');
const { splitDiscordMessage } = require('../services/translationFormatter');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('languages')
    .setDescription('Desteklenen bayrak ve dil listesini gösterir.'),

  async execute(interaction) {
    const messages = splitDiscordMessage(formatLanguageList());

    await interaction.reply({
      content: messages.shift(),
      ephemeral: true,
      allowedMentions: { parse: [] }
    });

    for (const message of messages) {
      await interaction.followUp({
        content: message,
        ephemeral: true,
        allowedMentions: { parse: [] }
      });
    }
  }
};
