module.exports = async function handleInteractionCreate(interaction, services) {
  if (!interaction.isChatInputCommand()) return;

  const command = interaction.client.commands.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction, services);
  } catch (error) {
    console.error('Komut çalıştırma hatası:', error);

    const payload = {
      content: 'Komut çalıştırılırken hata oluştu.',
      ephemeral: true,
      allowedMentions: { parse: [] }
    };

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(payload).catch(() => null);
    } else {
      await interaction.reply(payload).catch(() => null);
    }
  }
};
