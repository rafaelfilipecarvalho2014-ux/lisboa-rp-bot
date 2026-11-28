
const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle
} = require('discord.js');

// =====================================
// CONFIGURAÇÕES
// =====================================

const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;

const CANAL_SUPORTE = '1547754554714624118';
const CANAL_PEDIDOS = '1576337086225711265';

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// =====================================
// MULTAS — 32 INFRAÇÕES x 10 SITUAÇÕES
// TOTAL: 320 MULTAS
// =====================================

const infracoesBase = [
  { nome: 'Excesso de velocidade', valor: 120 },
  { nome: 'Condução perigosa', valor: 250 },
  { nome: 'Condução agressiva', valor: 180 },
  { nome: 'Passagem de sinal vermelho', valor: 150 },
  { nome: 'Desrespeito ao sinal STOP', valor: 100 },
  { nome: 'Desrespeito à cedência de passagem', valor: 100 },
  { nome: 'Ultrapassagem proibida', valor: 150 },
  { nome: 'Ultrapassagem pela direita', valor: 120 },
  { nome: 'Circulação em contramão', valor: 250 },
  { nome: 'Estacionamento proibido', valor: 60 },
  { nome: 'Estacionamento abusivo', valor: 100 },
  { nome: 'Paragem em local proibido', valor: 60 },
  { nome: 'Utilização indevida da buzina', valor: 50 },
  { nome: 'Utilização do telemóvel durante a condução', valor: 120 },
  { nome: 'Não utilização do cinto de segurança', valor: 100 },
  { nome: 'Transporte irregular de passageiros', valor: 150 },
  { nome: 'Condução sem iluminação obrigatória', valor: 100 },
  { nome: 'Veículo em mau estado', valor: 120 },
  { nome: 'Matrícula ilegível', valor: 100 },
  { nome: 'Falta de documentos do veículo', valor: 100 },
  { nome: 'Desrespeito pelas indicações policiais', valor: 200 },
  { nome: 'Fuga a uma operação STOP', valor: 300 },
  { nome: 'Não cedência de passagem a veículos de emergência', valor: 200 },
  { nome: 'Bloqueio da via pública', valor: 100 },
  { nome: 'Derrapagens em via pública', valor: 150 },
  { nome: 'Corridas ilegais', valor: 300 },
  { nome: 'Abandono de veículo na via pública', valor: 100 },
  { nome: 'Danos em propriedade pública', valor: 250 },
  { nome: 'Desrespeito por zona de circulação condicionada', valor: 150 },
  { nome: 'Circulação em passeio', valor: 100 },
  { nome: 'Falta de respeito durante fiscalização', valor: 100 },
  { nome: 'Obstrução de uma operação policial', valor: 200 }
];

const situacoes = [
  { nome: 'em zona urbana', extra: 0 },
  { nome: 'em zona escolar', extra: 30 },
  { nome: 'em zona residencial', extra: 20 },
  { nome: 'em zona de grande circulação', extra: 40 },
  { nome: 'junto a um cruzamento', extra: 30 },
  { nome: 'junto a uma passadeira', extra: 40 },
  { nome: 'junto a uma operação policial', extra: 50 },
  { nome: 'com perigo para outros condutores', extra: 60 },
  { nome: 'com perigo para peões', extra: 70 },
  { nome: 'com reincidência', extra: 100 }
];

const multas = [];

for (const infracao of infracoesBase) {
  for (const situacao of situacoes) {
    multas.push({
      nome: `${infracao.nome} — ${situacao.nome}`,
      valor: infracao.valor + situacao.extra
    });
  }
}

console.log(`Total de multas disponíveis: ${multas.length}`);

// =====================================
// REGRAS
// =====================================

const regrasRP = [
  '**1. Respeito:** respeita todos os jogadores.',
  '**2. Meta Gaming (MG):** não uses informações de fora do RP.',
  '**3. Power Gaming (PG):** não forces situações impossíveis.',
  '**4. RDM:** não ataques jogadores sem motivo de RP.',
  '**5. VDM:** não uses veículos para atacar jogadores.',
  '**6. Fear RP:** valoriza a vida da tua personagem.',
  '**7. Combat Logging:** não saias do jogo para evitar uma situação de RP.',
  '**8. Fail RP:** mantém um comportamento realista.',
  '**9. Armas:** respeita as regras de utilização de armas.',
  '**10. Assaltos:** cumpre as regras de assaltos do servidor.'
].join('\n');

const regrasDiscord = [
  '**1.** Respeita todos os membros.',
  '**2.** Não faças spam ou flood.',
  '**3.** Não publiques conteúdos proibidos.',
  '**4.** Não faças publicidade sem autorização.',
  '**5.** Utiliza os canais corretamente.',
  '**6.** Evita mencionar membros sem necessidade.',
  '**7.** Mantém um perfil adequado.',
  '**8.** Não mistures assuntos de RP com conversas fora do RP.',
  '**9.** Respeita as decisões da administração.',
  '**10.** Não explores bugs ou falhas do servidor.',
  '**11.** Respeita a privacidade dos outros.',
  '**12.** Utiliza o bom senso.'
].join('\n');

const regrasAssaltos = [
  '**1.** A abordagem deve ser clara.',
  '**2.** Dá oportunidade de reação à vítima.',
  '**3.** Respeita o Fear RP.',
  '**4.** Não cometas RDM ou VDM.',
  '**5.** Não utilizes informações externas ao RP.',
  '**6.** Não forces ações impossíveis.',
  '**7.** Respeita os limites definidos pela administração.',
  '**8.** Cumpre as regras relativas a reféns.',
  '**9.** Respeita os requisitos de presença policial.',
  '**10.** Cumpre os tempos de espera definidos.',
  '**11.** Não explores bugs ou zonas protegidas.',
  '**12.** Não realizes assaltos em zonas protegidas.'
].join('\n');

// =====================================
// COMANDOS SLASH
// =====================================

const comandos = [
  new SlashCommandBuilder()
    .setName('regras')
    .setDescription('Mostra as regras de roleplay'),

  new SlashCommandBuilder()
    .setName('regras-discord')
    .setDescription('Mostra as regras do Discord'),

  new SlashCommandBuilder()
    .setName('regras-assaltos')
    .setDescription('Mostra as regras dos assaltos'),

  new SlashCommandBuilder()
    .setName('multar')
    .setDescription('Passa uma multa a um membro')
    .addUserOption(option =>
      option
        .setName('membro')
        .setDescription('Membro que vai receber a multa')
        .setRequired(true)
    )
    .addStringOption(option =>
      option
        .setName('infracao')
        .setDescription('Pesquisa a infração')
        .setRequired(true)
        .setAutocomplete(true)
    )
    .addStringOption(option =>
      option
        .setName('observacoes')
        .setDescription('Observações adicionais')
        .setRequired(false)
        .setMaxLength(500)
    ),

  new SlashCommandBuilder()
    .setName('painel')
    .setDescription('Publica a Central de Serviços do Lisboa RP')
].map(comando => comando.toJSON());

// =====================================
// EMBEDS DAS REGRAS
// =====================================

function criarEmbed(titulo, descricao, cor = '#202735') {
  return new EmbedBuilder()
    .setColor(cor)
    .setTitle(titulo)
    .setDescription(descricao)
    .setFooter({ text: 'LISBOA RP • SISTEMA OFICIAL' })
    .setTimestamp();
}

// =====================================
// COMANDO MULTAR
// =====================================

async function executarMulta(interaction) {
  const membro = interaction.options.getUser('membro');
  const pesquisa = interaction.options.getString('infracao');
  const observacoes = interaction.options.getString('observacoes');

  const infracao = multas.find(
    multa => multa.nome.toLowerCase() === pesquisa.toLowerCase()
  );

  if (!infracao) {
    return interaction.reply({
      content: 'Não encontrei essa infração. Pesquisa novamente.',
      ephemeral: true
    });
  }

  const embed = new EmbedBuilder()
    .setColor('#C0392B')
    .setTitle('🚨 NOVA MULTA | LISBOA RP')
    .addFields(
      {
        name: '👮 Agente responsável',
        value: `${interaction.user}`
      },
      {
        name: '👤 Infrator',
        value: `${membro}`
      },
      {
        name: '📋 Infração',
        value: infracao.nome
      },
      {
        name: '💶 Valor',
        value: `${infracao.valor}€`
      }
    )
    .setFooter({ text: 'LISBOA RP • SISTEMA DE MULTAS' })
    .setTimestamp();

  if (observacoes) {
    embed.addFields({
      name: '📝 Observações',
      value: observacoes
    });
  }

  await interaction.reply({
    embeds: [embed],
    allowedMentions: { users: [membro.id] }
  });
}

// =====================================
// CENTRAL DE SERVIÇOS
// =====================================

async function publicarPainel(interaction) {
  const embed = new EmbedBuilder()
    .setColor('#202735')
    .setTitle('🏛️ LISBOA RP | CENTRAL DE SERVIÇOS')
    .setDescription(
      'Bem-vindo à **Central de Serviços do Lisboa RP**!\n\n' +
      'Através deste painel, podes contactar a equipa de suporte ou enviar propostas para melhorar a cidade.\n\n' +
      '🎧 **Suporte**\n' +
      'Precisas de ajuda? Acede ao nosso canal de suporte para esclarecer dúvidas ou comunicar algum problema.\n\n' +
      '🔄 **Pedir Atualização**\n' +
      'Tens uma ideia para melhorar o Lisboa RP? Envia a tua proposta para ser analisada pela administração.'
    )
    .setFooter({ text: 'LISBOA RP • CENTRAL DE SERVIÇOS' })
    .setTimestamp();

  const botoes = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel('Suporte')
      .setEmoji('🎧')
      .setStyle(ButtonStyle.Link)
      .setURL(
        `https://discord.com/channels/${GUILD_ID}/${CANAL_SUPORTE}`
      ),

    new ButtonBuilder()
      .setCustomId('pedir_atualizacao')
      .setLabel('Pedir Atualização')
      .setEmoji('🔄')
      .setStyle(ButtonStyle.Success)
  );

  await interaction.reply({
    embeds: [embed],
    components: [botoes]
  });
}

// =====================================
// FORMULÁRIO DE ATUALIZAÇÃO
// =====================================

async function abrirFormulario(interaction) {
  const modal = new ModalBuilder()
    .setCustomId('formulario_atualizacao')
    .setTitle('Pedido de Atualização');

  const nome = new TextInputBuilder()
    .setCustomId('nome_atualizacao')
    .setLabel('Nome da atualização')
    .setPlaceholder('Ex.: Novos veículos')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setMaxLength(100);

  const tipo = new TextInputBuilder()
    .setCustomId('tipo_atualizacao')
    .setLabel('Tipo de atualização')
    .setPlaceholder('Veículos, mapa, uniformes, sistemas, outro...')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setMaxLength(100);

  const descricao = new TextInputBuilder()
    .setCustomId('descricao_atualizacao')
    .setLabel('Descrição da proposta')
    .setPlaceholder('Explica a tua ideia...')
    .setStyle(TextInputStyle.Paragraph)
    .setRequired(true)
    .setMaxLength(1000);

  modal.addComponents(
    new ActionRowBuilder().addComponents(nome),
    new ActionRowBuilder().addComponents(tipo),
    new ActionRowBuilder().addComponents(descricao)
  );

  await interaction.showModal(modal);
}

// =====================================
// RECEBER PEDIDO DE ATUALIZAÇÃO
// =====================================

async function receberPedido(interaction) {
  const nome = interaction.fields.getTextInputValue('nome_atualizacao');
  const tipo = interaction.fields.getTextInputValue('tipo_atualizacao');
  const descricao = interaction.fields.getTextInputValue('descricao_atualizacao');

  const canal = await interaction.guild.channels.fetch(CANAL_PEDIDOS);

  if (!canal || !canal.isTextBased()) {
    return interaction.reply({
      content: 'Não foi possível encontrar o canal de pedidos.',
      ephemeral: true
    });
  }

  const embed = new EmbedBuilder()
    .setColor('#168653')
    .setTitle('🔄 NOVO PEDIDO DE ATUALIZAÇÃO')
    .addFields(
      {
        name: 'Membro',
        value: `${interaction.user}`
      },
      {
        name: 'Nome da atualização',
        value: nome
      },
      {
        name: 'Tipo',
        value: tipo
      },
      {
        name: 'Descrição',
        value: descricao
      }
    )
    .setFooter({ text: 'LISBOA RP • PEDIDOS DE ATUALIZAÇÃO' })
    .setTimestamp();

  await canal.send({
    embeds: [embed],
    allowedMentions: { parse: [] }
  });

  await interaction.reply({
    content: '✅ O teu pedido foi enviado à administração do Lisboa RP para análise!',
    ephemeral: true
  });
}

// =====================================
// AUTOCOMPLETE DAS MULTAS
// =====================================

async function tratarAutocomplete(interaction) {
  const pesquisa = interaction.options.getFocused().toLowerCase();

  const resultados = multas
    .filter(multa => multa.nome.toLowerCase().includes(pesquisa))
    .slice(0, 25)
    .map(multa => ({
      name: `${multa.nome} — ${multa.valor}€`,
      value: multa.nome
    }));

  await interaction.respond(resultados);
}

// =====================================
// EVENTO DE INTERAÇÕES
// =====================================

client.on('interactionCreate', async interaction => {
  try {
    if (interaction.isAutocomplete()) {
      if (interaction.commandName === 'multar') {
        await tratarAutocomplete(interaction);
      }
      return;
    }

    if (interaction.isButton()) {
      if (interaction.customId === 'pedir_atualizacao') {
        await abrirFormulario(interaction);
      }
      return;
    }

    if (interaction.isModalSubmit()) {
      if (interaction.customId === 'formulario_atualizacao') {
        await receberPedido(interaction);
      }
      return;
    }

    if (!interaction.isChatInputCommand()) return;

    switch (interaction.commandName) {
      case 'regras':
        await interaction.reply({
          embeds: [
            criarEmbed('📜 REGRAS DE ROLEPLAY', regrasRP)
          ]
        });
        break;

      case 'regras-discord':
        await interaction.reply({
          embeds: [
            criarEmbed('📜 REGRAS DO DISCORD', regrasDiscord)
          ]
        });
        break;

      case 'regras-assaltos':
        await interaction.reply({
          embeds: [
            criarEmbed('🚨 REGRAS DE ASSALTOS', regrasAssaltos)
          ]
        });
        break;

      case 'multar':
        await executarMulta(interaction);
        break;

      case 'painel':
        await publicarPainel(interaction);
        break;
    }
  } catch (error) {
    console.error('Erro ao executar interação:', error);

    if (interaction.isRepliable()) {
      const resposta = {
        content: 'Ocorreu um erro ao executar esta ação. Tenta novamente.',
        ephemeral: true
      };

      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(resposta).catch(() => {});
      } else {
        await interaction.reply(resposta).catch(() => {});
      }
    }
  }
});

// =====================================
// BOT ONLINE
// =====================================

client.once('clientReady', () => {
  console.log(`Bot online: ${client.user.tag}`);
  console.log(`Total de multas: ${multas.length}`);
});

client.on('error', error => {
  console.error('Erro no cliente Discord:', error);
});

// =====================================
// REGISTAR COMANDOS E INICIAR
// =====================================

async function iniciarBot() {
  if (!TOKEN || !CLIENT_ID || !GUILD_ID) {
    throw new Error(
      'Faltam variáveis: DISCORD_TOKEN, CLIENT_ID ou GUILD_ID.'
    );
  }

  console.log('A registar os comandos...');

  const rest = new REST({ version: '10' }).setToken(TOKEN);

  await rest.put(
    Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
    { body: comandos }
  );

  console.log('Comandos registados com sucesso!');

  await client.login(TOKEN);
}

iniciarBot().catch(error => {
  console.error('Não foi possível iniciar o bot:', error);
  process.exitCode = 1;
});
