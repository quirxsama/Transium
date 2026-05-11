const { SlashCommandBuilder } = require('discord.js');
const { getLanguageByInput, getLanguageChoices } = require('../utils/flagLanguages');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('autotranslate')
    .setDescription('Yazdığın mesajları seçilen dile otomatik çevirir veya kapatır.')
    .addStringOption((option) =>
      option
        .setName('dil')
        .setDescription('Hedef dil veya off')
        .setRequired(true)
        .addChoices(
          { name: 'Kapat', value: 'off' },
          ...getLanguageChoices()
        )
    ),

  async execute(interaction, { autoTranslateStore }) {
    const input = interaction.options.getString('dil', true);

    if (input === 'off' || input === 'kapat') {
      autoTranslateStore.remove(interaction.user.id);
      await interaction.reply({
        content: 'Otomatik çeviri kapatıldı.',
        ephemeral: true,
        allowedMentions: { parse: [] }
      });
      return;
    }

    const language = getLanguageByInput(input);
    if (!language) {
      await interaction.reply({
        content: 'Bu dil desteklenmiyor. /languages ile listeyi görebilirsin.',
        ephemeral: true,
        allowedMentions: { parse: [] }
      });
      return;
    }

    autoTranslateStore.set(interaction.user.id, language);
    await interaction.reply({
      content: `Otomatik çeviri açıldı: ${language.flag} ${language.name}`,
      ephemeral: true,
      allowedMentions: { parse: [] }
    });
  }
};
