const { REST, Routes } = require('discord.js');
const { config, validateCommandConfig } = require('./config');
const autotranslateCommand = require('./commands/autotranslate');
const languagesCommand = require('./commands/languages');

validateCommandConfig();

const commands = [
  autotranslateCommand.data.toJSON(),
  languagesCommand.data.toJSON()
];

const rest = new REST({ version: '10' }).setToken(config.discordToken);

async function registerCommands() {
  const route = config.discordGuildId
    ? Routes.applicationGuildCommands(config.discordClientId, config.discordGuildId)
    : Routes.applicationCommands(config.discordClientId);

  await rest.put(route, { body: commands });

  console.log(
    config.discordGuildId
      ? `Slash komutlar sunucuya kaydedildi: ${config.discordGuildId}`
      : 'Slash komutlar global kaydedildi.'
  );
}

registerCommands().catch((error) => {
  console.error('Slash komut kayıt hatası:', error);
  process.exit(1);
});
