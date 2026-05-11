const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const { config, validateRuntimeConfig } = require('./config');
const { createDeepLService } = require('./services/deeplService');
const { createUserAutoTranslateStore } = require('./services/userAutoTranslateStore');
const autotranslateCommand = require('./commands/autotranslate');
const languagesCommand = require('./commands/languages');
const handleInteractionCreate = require('./events/interactionCreate');
const handleMessageCreate = require('./events/messageCreate');
const handleMessageReactionAdd = require('./events/messageReactionAdd');

validateRuntimeConfig();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});

client.commands = new Collection();
client.commands.set(autotranslateCommand.data.name, autotranslateCommand);
client.commands.set(languagesCommand.data.name, languagesCommand);

const services = {
  translator: createDeepLService(config),
  autoTranslateStore: createUserAutoTranslateStore(config.autoTranslateStoreFile)
};

client.once('ready', () => {
  console.log(`${client.user.tag} aktif.`);
});

client.on('interactionCreate', (interaction) => handleInteractionCreate(interaction, services));
client.on('messageCreate', (message) => handleMessageCreate(message, services));
client.on('messageReactionAdd', (reaction, user) => handleMessageReactionAdd(reaction, user, services));

client.login(config.discordToken);
