
const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
  EmbedBuilder
} = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds
  ]
});

// ==========================================
// MULTAS
// ==========================================

const multas = [
  // VELOCIDADE
  { nome: 'Excesso de velocidade', valor: 150 },
  { nome: 'Velocidade inadequada às condições da via', valor: 100 },
  { nome: 'Corridas ilegais', valor: 300 },

  // SINALIZAÇÃO
  { nome: 'Desrespeito por sinal vermelho', valor: 150 },
  { nome: 'Desrespeito por sinal STOP', valor: 120 },
  { nome: 'Desrespeito por sinal de cedência de passagem', valor: 100 },
  { nome: 'Desrespeito por sinalização vertical', valor: 100 },
  { nome: 'Desrespeito por sinalização horizontal', valor: 75 },
  { nome: 'Desrespeito por ordem de agente de autoridade', valor: 200 },

  // CONDUÇÃO
  { nome: 'Condução perigosa', valor: 250 },
  { nome: 'Condução sem habilitação', valor: 300 },
  { nome: 'Condução sem documentos obrigatórios', valor: 100 },
  { nome: 'Condução sem seguro', valor: 200 },
  { nome: 'Condução com veículo sem inspeção', valor: 150 },
  { nome: 'Condução em contramão', valor: 200 },
  { nome: 'Ultrapassagem perigosa', valor: 150 },
  { nome: 'Ultrapassagem em local proibido', valor: 125 },
  { nome: 'Mudança de direção sem sinalização', valor: 75 },
  { nome: 'Não utilização dos indicadores de mudança de direção', valor: 50 },
  { nome: 'Não manter distância de segurança', valor: 100 },
  { nome: 'Falta de cedência de passagem', valor: 125 },
  { nome: 'Não parar perante passagem de peões', valor: 100 },
  { nome: 'Utilização indevida da buzina', valor: 50 },

  // ESTACIONAMENTO
  { nome: 'Estacionamento ilegal', valor: 75 },
  { nome: 'Estacionamento em cima do passeio', valor: 75 },
  { nome: 'Estacionamento em lugar reservado', valor: 100 },
  { nome: 'Estacionamento em segunda fila', valor: 75 },
  { nome: 'Estacionamento em local proibido', valor: 100 },
  { nome: 'Obstrução da via pública', valor: 125 },
  { nome: 'Estacionamento em local destinado a emergência', valor: 150 },

  // VEÍCULO
  { nome: 'Veículo sem matrícula', valor: 200 },
  { nome: 'Matrícula ilegível ou ocultada', valor: 150 },
  { nome: 'Alterações ilegais no veículo', valor: 150 },
  { nome: 'Utilização de veículo não autorizado', valor: 200 },
  { nome: 'Veículo em condições inadequadas de circulação', valor: 150 },
  { nome: 'Falta de iluminação obrigatória', valor: 75 },

  // COMPORTAMENTO
  { nome: 'Desrespeito pelas autoridades', valor: 150 },
  { nome: 'Obstrução da atuação policial', valor: 200 },
  { nome: 'Abandono de veículo na via pública', valor: 100 },
  { nome: 'Utilização indevida de sinais sonoros', valor: 75 },
  { nome: 'Transporte inadequado de passageiros', valor: 100 },
  { nome: 'Não utilização do cinto de segurança', valor: 100 },
  { nome: 'Utilização do telemóvel durante a condução', valor: 125 }
];

// ==========================================
// REGRAS
// ==========================================

const regrasRP = `
**1. Respeito**
Todos os jogadores devem respeitar os restantes membros e a equipa administrativa. Não são permitidos preconceito, assédio, ameaças ou comportamentos tóxicos.

**2. Metagaming (MG)**
É proibido utilizar informações obtidas fora do jogo dentro do Roleplay. Exemplo: utilizar a localização de alguém vista numa transmissão.

**3. Powergaming (PG)**
É proibido realizar ações impossíveis ou forçar resultados sem dar oportunidade de resposta aos outros jogadores.

**4. RDM**
É proibido atacar ou eliminar outro jogador sem uma razão válida dentro do Roleplay.

**5. VDM**
É proibido utilizar veículos como armas sem contexto válido de Roleplay.

**6. Fear RP**
Deves valorizar a vida da tua personagem e agir de forma adequada quando estiver claramente ameaçada.

**7. Combat Logging**
É proibido sair do servidor para evitar uma morte, detenção, assalto, perseguição ou outra situação de Roleplay. Em caso de falha técnica, informa a Administração.

**8. Fail RP**
Todas as ações devem ser lógicas e realistas, respeitando o contexto do Roleplay.

**9. Utilização de armas**
Não utilizes armas sem contexto de Roleplay. Disparos e confrontos devem ter uma justificação dentro da história.

**10. Assaltos e crimes**
Os crimes devem ter contexto de Roleplay. É proibido aproveitar-se de jogadores novos ou repetir crimes contra a mesma pessoa de forma abusiva. Devem ser respeitadas as regras específicas de cada atividade.
`;

const regrasDiscord = `
**1. Respeito**
Não são permitidos insultos, assédio ou discriminação.

**2. Spam e flood**
É proibido enviar mensagens, emojis, imagens, menções ou comandos repetidamente.

**3. Conteúdo proibido**
Não são permitidos conteúdos NSFW, violência gráfica, conteúdos ilegais ou links suspeitos e maliciosos.

**4. Publicidade**
Não é permitida publicidade de outros servidores, comunidades ou serviços sem autorização da Administração. Também não é permitida publicidade por mensagens privadas.

**5. Canais**
Utiliza cada canal para a finalidade a que se destina.

**6. Menções**
É proibido abusar das menções @everyone, @here ou às equipas.

**7. Nomes e perfis**
Não são permitidos nomes, fotografias ou estados ofensivos ou provocatórios, nem a imitação de membros da equipa.

**8. Roleplay**
Não utilizes informações obtidas fora do jogo dentro do Roleplay. As conversas fora de personagem devem acontecer nos canais apropriados.

**9. Equipa administrativa**
Respeita as decisões da equipa. Caso discordes de alguma decisão, utiliza o suporte em vez de iniciar discussões públicas.

**10. Bugs e exploits**
Não utilizes bugs ou exploits para obter vantagens. Reporta-os à equipa.

**11. Privacidade**
Não partilhes informações pessoais tuas ou de terceiros sem autorização.

**12. Bom senso**
Ajuda a manter uma comunidade saudável. A Administração poderá atuar perante situações não previstas nestas regras.
`;

const regrasAssaltos = `
**1. Abordagem**
Deve existir uma abordagem verbal clara antes de exigir bens ou iniciar um assalto.

**2. Tempo de reação**
A vítima deve ter tempo para reagir à abordagem. Não é permitido disparar imediatamente sem dar oportunidade de resposta.

**3. Fear RP**
Todos os envolvidos devem respeitar o Fear RP e valorizar a vida das suas personagens.

**4. RDM e VDM**
Não são permitidos ataques ou utilização de veículos como armas sem contexto válido.

**5. Metagaming**
É proibido utilizar informações obtidas fora do jogo durante um assalto.

**6. Powergaming**
Não podes forçar ações ou resultados sobre outros jogadores.

**7. Limites**
Os limites de dinheiro e objetos roubados serão definidos pela Administração.

**8. Reféns**
A quantidade de reféns, localização e exigências devem respeitar as regras definidas pela Administração.

**9. Presença policial**
Poderá ser exigido um número mínimo de agentes em serviço, conforme definido pela Administração.

**10. Intervalo entre assaltos**
Deve ser respeitado o tempo de espera definido pela Administração entre assaltos.

**11. Bugs e safe zones**
É proibido utilizar bugs, zonas seguras ou mecânicas do jogo para obter vantagens ou escapar a um assalto.

**12. Zonas seguras**
Não são permitidos assaltos em hospitais, locais de aparecimento, esquadras ou outras zonas protegidas.
`;

// ==========================================
// COMANDOS
// ==========================================

const comandos = [

  new SlashCommandBuilder()
    .setName('regras')
    .setDescription('Consultar as regras de Roleplay'),

  new SlashCommandBuilder()
    .setName('regras-discord')
    .setDescription('Consultar as regras do Discord'),

  new SlashCommandBuilder()
    .setName('regras-assaltos')
    .setDescription('Consultar as regras de assaltos'),

  new SlashCommandBuilder()
    .setName('multar')
    .setDescription('Passar uma multa a um membro')
    .addUserOption(option =>
      option
        .setName('membro')
        .setDescription('Membro que vai receber a multa')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('infracao')
        .setDescription('Escolhe ou pesquisa a infração')
        .setRequired(true)
        .setAutocomplete(true)
    )
    .addStringOption(option =>
      option
        .setName('observacoes')
        .setDescription('Observações adicionais (opcional)')
        .setRequired(false)
        .setMaxLength(500)
    )

].map(comando => comando.toJSON());

// ==========================================
// REGISTAR COMANDOS
// ==========================================

const rest = new REST({ version: '10' })
  .setToken(process.env.DISCORD_TOKEN);

async function iniciarBot() {
  try {
    console.log('A registar os comandos...');

    await rest.put(
      Routes.applicationGuildCommands(
        process.env.CLIENT_ID,
        process.env.GUILD_ID
      ),
      { body: comandos }
    );

    console.log('Comandos registados com sucesso!');

    await client.login(process.env.DISCORD_TOKEN);

  } catch (erro) {
    console.error('Erro ao iniciar o bot:', erro);
  }
}

// ==========================================
// BOT ONLINE
// ==========================================

client.once('clientReady', () => {
  console.log(`Bot online: ${client.user.tag}`);
});

// ==========================================
// INTERAÇÕES
// ==========================================

client.on('interactionCreate', async interaction => {

  // AUTOCOMPLETE DAS MULTAS

  if (interaction.isAutocomplete()) {

    if (interaction.commandName === 'multar') {

      const pesquisa = interaction.options.getFocused().toLowerCase();

      const resultados = multas
        .filter(multa =>
          multa.nome.toLowerCase().includes(pesquisa)
        )
        .map(multa => ({
          name: `${multa.nome} — ${multa.valor}€`,
          value: multa.nome
        }))
        .slice(0, 25);

      await interaction.respond(resultados);
    }

    return;
  }

  if (!interaction.isChatInputCommand()) return;

  // /REGRAS

  if (interaction.commandName === 'regras') {

    const embed = new EmbedBuilder()
      .setColor(0xD6A53B)
      .setTitle('LISBOA RP | REGRAS DE ROLEPLAY')
      .setDescription(regrasRP)
      .setFooter({ text: 'LISBOA RP — Regras oficiais' });

    await interaction.reply({ embeds: [embed] });
  }

  // /REGRAS-DISCORD

  if (interaction.commandName === 'regras-discord') {

    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('LISBOA RP | REGRAS DO DISCORD')
      .setDescription(regrasDiscord)
      .setFooter({ text: 'LISBOA RP — Regras oficiais' });

    await interaction.reply({ embeds: [embed] });
  }

  // /REGRAS-ASSALTOS

  if (interaction.commandName === 'regras-assaltos') {

    const embed = new EmbedBuilder()
      .setColor(0xD6A53B)
      .setTitle('LISBOA RP | REGRAS DE ASSALTOS')
      .setDescription(regrasAssaltos)
      .setFooter({ text: 'LISBOA RP — Regras oficiais' });

    await interaction.reply({ embeds: [embed] });
  }

  // /MULTAR

  if (interaction.commandName === 'multar') {

    const membro = interaction.options.getUser('membro');
    const nomeInfracao = interaction.options.getString('infracao');
    const observacoes = interaction.options.getString('observacoes');

    const multa = multas.find(
      item => item.nome === nomeInfracao
    );

    if (!multa) {
      return interaction.reply({
        content: 'Essa infração não foi encontrada. Seleciona uma das opções disponíveis.',
        ephemeral: true
      });
    }

    const campos = [
      {
        name: 'Agente responsável',
        value: `${interaction.user}`,
        inline: true
      },
      {
        name: 'Infrator',
        value: `${membro}`,
        inline: true
      },
      {
        name: 'Infração',
        value: multa.nome,
        inline: false
      },
      {
        name: 'Valor da multa',
        value: `**${multa.valor}€**`,
        inline: false
      }
    ];

    if (observacoes) {
      campos.push({
        name: 'Observações',
        value: observacoes,
        inline: false
      });
    }

    const embed = new EmbedBuilder()
      .setColor(0xD6A53B)
      .setTitle('🚔 LISBOA RP | MULTA EMITIDA')
      .setDescription('Foi registada uma nova multa.')
      .addFields(campos)
      .setFooter({
        text: 'LISBOA RP — Sistema de multas'
      })
      .setTimestamp();

    await interaction.reply({
      embeds: [embed],
      allowedMentions: {
        users: [membro.id]
      }
    });
  }

});

// ==========================================
// INICIAR BOT
// ==========================================

iniciarBot();
