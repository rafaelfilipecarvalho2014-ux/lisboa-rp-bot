

const {
  Client,
  GatewayIntentBits,
  REST,
  Routes
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds
  ]
});

const comandos = [
  {
    name: 'ajuda',
    description: 'Mostra os comandos do Lisboa RP'
  },
  {
    name: 'regras',
    description: 'Mostra as regras do Lisboa RP'
  }
];

client.once('ready', async () => {
  console.log(`🇵🇹 ${client.user.tag} está online!`);

  const rest = new REST({ version: '10' })
    .setToken(process.env.DISCORD_TOKEN);

  try {
    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: comandos }
    );

    console.log('Comandos registados com sucesso!');
  } catch (erro) {
    console.error(erro);
  }
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ajuda') {
    await interaction.reply(
      '🇵🇹 **LISBOA RP | AJUDA**\n\n' +
      ' `/ajuda` — Mostra os comandos disponíveis.\n' +
      '`/regras` — Consulta as regras do servidor.\n\n' +
      'Mais comandos serão adicionados em breve!'
    );
  }

  if (interaction.commandName === 'regras') {
    await interaction.reply(
      '🇵🇹 **LISBOA RP | REGRAS**\n\n' +
      '1. Respeita todos os membros.\n' +
      '2. Não faças RDM ou VDM.\n' +
      '3. Não faças metagaming ou powergaming.\n' +
      '4. Respeita as decisões da equipa de staff.\n' +
      '5. Mantém sempre um bom comportamento.\n\n' +
      'Obrigado por fazeres parte do Lisboa RP!'
    );
  }
});

client.login(process.env.DISCORD_TOKEN);
