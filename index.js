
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

// COMANDOS DO LISBOA RP
const comandos = [
  {
    name: 'ajuda',
    description: 'Mostra os comandos do Lisboa RP'
  },
  {
    name: 'regras',
    description: 'Mostra as regras gerais de Roleplay'
  },
  {
    name: 'regras-discord',
    description: 'Mostra as regras do servidor Discord'
  }
];

// REGISTAR COMANDOS E LIGAR BOT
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

// RESPONDER AOS COMANDOS
client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  // AJUDA
  if (interaction.commandName === 'ajuda') {
    await interaction.reply({
      content:
        '🇵🇹 **LISBOA RP | AJUDA**\n\n' +
        '`/ajuda` — Mostra os comandos disponíveis.\n' +
        '`/regras` — Mostra as regras gerais de Roleplay.\n' +
        '`/regras-discord` — Mostra as regras do Discord.\n\n' +
        'Mais comandos serão adicionados em breve!'
    });
  }

  // REGRAS DE ROLEPLAY
  if (interaction.commandName === 'regras') {
    await interaction.reply({
      content: `📜 **REGRAS GERAIS — ROLEPLAY | LISBOA RP**

**1. Respeito e bom senso**
- Respeita todos os jogadores e membros da Staff.
- Não são permitidos preconceito, assédio, ameaças ou comportamentos tóxicos.
- Discussões OOC não devem interferir com o RP.

**2. Metagaming (MG)**
- É proibido utilizar informações obtidas fora do jogo dentro do RP.
- Exemplo: ver uma live e descobrir a localização de um jogador para o encontrar dentro do jogo.

**3. Powergaming (PG)**
- É proibido realizar ações impossíveis ou forçar situações sem dar oportunidade de resposta ao outro jogador.
- Exemplo: obrigar alguém a entregar um item sem permitir qualquer reação.

**4. RDM**
- É proibido matar ou atacar outro jogador sem uma razão válida dentro do RP.

**5. VDM**
- É proibido utilizar veículos como armas para atropelar ou matar jogadores sem contexto válido de RP.

**6. Fear RP**
- Deves valorizar a vida da tua personagem.
- Quando estiveres numa situação em que a tua vida está claramente ameaçada, deves agir de acordo com essa situação.

**7. Combat Logging**
- É proibido sair do servidor para evitar uma morte, prisão, assalto, perseguição ou outra situação de RP.
- Em caso de crash, informa a Staff assim que possível.

**8. Fail RP**
- Não faças ações que quebrem a lógica ou o realismo da situação.
- Mantém o comportamento da personagem coerente com o ambiente e a situação.

**9. Uso de armas**
- Não utilizes armas sem motivo ou contexto de RP.
- Disparos e confrontos devem ter uma justificação dentro da história.

**10. Assaltos e crimes**
- Assaltos, sequestros e outros crimes devem possuir contexto de RP.
- É proibido abusar de novos jogadores ou repetir crimes constantemente contra a mesma pessoa.
- Devem ser respeitadas as regras específicas de cada atividade criminosa.

⚠️ O incumprimento destas regras poderá resultar em sanções aplicadas pela equipa de Staff.

🇵🇹 **LISBOA RP — A tua cidade, a tua história.**`
    });
  }

  // REGRAS DO DISCORD
  if (interaction.commandName === 'regras-discord') {
    await interaction.reply({
      content: `📜 **REGRAS DO DISCORD — LISBOA RP**

**1. Respeito**
- Respeita todos os membros.
- Não são permitidos insultos, assédio ou discriminação.

**2. Spam e Flood**
- Não envies mensagens, emojis, imagens ou menções repetidamente.
- Evita o uso excessivo de comandos.

**3. Conteúdo Proibido**
- Não são permitidos conteúdos NSFW, violência gráfica ou conteúdos ilegais.
- Não partilhes links suspeitos, vírus ou conteúdos maliciosos.

**4. Divulgação**
- Não divulgues outros servidores, comunidades ou serviços sem autorização da Staff.
- É proibida a publicidade por mensagens privadas.

**5. Utilização dos Canais**
- Utiliza cada canal para a sua finalidade.
- Respeita a organização do servidor.

**6. Menções**
- Não abuses das menções a @everyone, @here ou à Staff.

**7. Nomes e Perfis**
- Não utilizes nomes, avatares ou estados ofensivos.
- Não te faças passar por membros da Staff.

**8. Roleplay**
- Não utilizes informações OOC dentro do RP.
- Discute assuntos de RP nos canais apropriados.

**9. Staff**
- Respeita as decisões da equipa de moderação.
- Utiliza os tickets para esclarecer discordâncias.

**10. Bugs e Exploits**
- Não abuses de bugs ou vantagens injustas.
- Comunica os problemas à Staff.

**11. Privacidade**
- Não partilhes informações pessoais de outros membros sem autorização.

**12. Bom Senso**
- Contribui para uma comunidade saudável.
- A Staff poderá intervir em situações não previstas nestas regras.

⚠️ O incumprimento destas regras poderá resultar em sanções.

🇵🇹 **LISBOA RP — A tua cidade, a tua história.**`
    });
  }
});

// LIGAR O BOT
client.login(process.env.DISCORD_TOKEN);
