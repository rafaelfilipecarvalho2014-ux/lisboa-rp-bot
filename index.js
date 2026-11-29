
const {
  Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder,
  EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle,
  ModalBuilder, TextInputBuilder, TextInputStyle,
  UserSelectMenuBuilder, PermissionFlagsBits, ChannelType
} = require('discord.js');

// =====================================
// CONFIGURAÇÕES
// =====================================

const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_REPOSITORY = process.env.GITHUB_REPOSITORY;

const CANAL_SUPORTE = '1547754554714624118';
const CANAL_PEDIDOS = '1576337086225711265';
const CANAL_ENTRADAS_SAIDAS = '1547754552927854668';
const CANAL_LOGS_SEGURANCA = '1549504963938623610';

const FICHEIRO_BANCO = 'data/banco.json';
const FICHEIRO_CARTOES = 'data/cartoes.json';

const INTERVALO_SALARIO = 36 * 60 * 60 * 1000;

const CARGO_FUNDADOR = '1547754552370135185';
const CARGO_SUB_FUNDADOR = '1547754552370135184';
const CARGO_STAFF = '1547754552361754659';

const ESCRITORIOS = [
  '1547754553552797731',
  '1561853357348487178',
  '1561853103777644597'
];

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// =====================================
// SALÁRIOS
// =====================================

const salarios = [
  { nome: 'Presidente', id: '1547754552332132412', valor: 7000 },
  { nome: 'Comandante-Geral da GNR', id: '1547754552311418906', valor: 5000 },
  { nome: 'Tenente-General', id: '1547754552311418904', valor: 5000 },
  { nome: 'Comandante-Geral da PSP', id: '1547754552332132406', valor: 5000 },
  { nome: 'Diretor Nacional Adjunto', id: '1547754552332132405', valor: 5000 },
  { nome: 'Guarda da GNR', id: '1547754552311418901', valor: 3500 },
  { nome: 'Agente da PSP', id: '1547754552319541248', valor: 3500 },
  { nome: 'Bombeiro', id: '1547754552269213706', valor: 3000 },
  { nome: 'INEM', id: '1547754552281923588', valor: 3000 },
  { nome: 'Mecânico', id: '1547754552269213715', valor: 1500 },
  { nome: 'Civil', id: '1547754552172879914', valor: 1200 }
];

// =====================================
// MULTAS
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
// EMBEDS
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
// MEGA MODO DE SEGURANÇA
// =====================================

const seguranca = {
  ativo: true,
  antiSpam: true,
  antiLinks: true,
  antiConvites: true,
  antiMencoes: true
};

const mensagensRecentes = new Map();
const avisosRecentes = new Map();

function eFundador(member) {
  return Boolean(
    member?.roles?.cache?.has(CARGO_FUNDADOR) ||
    member?.roles?.cache?.has(CARGO_SUB_FUNDADOR)
  );
}

function criarPainelSeguranca() {
  const estado = valor => valor ? '🟢 ATIVADO' : '🔴 DESATIVADO';

  const embed = criarEmbed(
    '🛡️ MEGA MODO DE SEGURANÇA',
    `**Proteção geral:** ${estado(seguranca.ativo)}\n\n` +
    `🚫 Anti-spam / anti-flood: ${estado(seguranca.antiSpam)}\n` +
    `🔗 Bloqueio de links: ${estado(seguranca.antiLinks)}\n` +
    `📨 Bloqueio de convites Discord: ${estado(seguranca.antiConvites)}\n` +
    `📢 Controlo de menções em massa: ${estado(seguranca.antiMencoes)}\n\n` +
    'Apenas Fundador e Sub-Fundador podem controlar este painel.',
    '#1677C8'
  );

  const linha1 = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('seguranca_master')
      .setLabel(seguranca.ativo ? 'Desativar Mega Segurança' : 'Ativar Mega Segurança')
      .setStyle(seguranca.ativo ? ButtonStyle.Danger : ButtonStyle.Success),
    new ButtonBuilder()
      .setCustomId('seguranca_spam')
      .setLabel(`Anti-spam: ${seguranca.antiSpam ? 'ON' : 'OFF'}`)
      .setStyle(seguranca.antiSpam ? ButtonStyle.Success : ButtonStyle.Secondary),
    new ButtonBuilder()
      .setCustomId('seguranca_links')
      .setLabel(`Links: ${seguranca.antiLinks ? 'ON' : 'OFF'}`)
      .setStyle(seguranca.antiLinks ? ButtonStyle.Success : ButtonStyle.Secondary)
  );

  const linha2 = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('seguranca_convites')
      .setLabel(`Convites: ${seguranca.antiConvites ? 'ON' : 'OFF'}`)
      .setStyle(seguranca.antiConvites ? ButtonStyle.Success : ButtonStyle.Secondary),
    new ButtonBuilder()
      .setCustomId('seguranca_mencoes')
      .setLabel(`Menções: ${seguranca.antiMencoes ? 'ON' : 'OFF'}`)
      .setStyle(seguranca.antiMencoes ? ButtonStyle.Success : ButtonStyle.Secondary),
    new ButtonBuilder()
      .setCustomId('seguranca_atualizar')
      .setLabel('Atualizar painel')
      .setEmoji('🔄')
      .setStyle(ButtonStyle.Primary)
  );

  return { embeds: [embed], components: [linha1, linha2] };
}

async function registarIncidente(guild, titulo, descricao, cor = '#D83C3E') {
  try {
    const canal = await guild.channels.fetch(CANAL_LOGS_SEGURANCA).catch(() => null);

    if (!canal || !canal.isTextBased()) {
      console.error('Canal de logs de segurança não encontrado.');
      return;
    }

    await canal.send({
      embeds: [
        new EmbedBuilder()
          .setColor(cor)
          .setTitle(titulo)
          .setDescription(descricao.slice(0, 4000))
          .setFooter({ text: 'LISBOA RP • REGISTO DE SEGURANÇA' })
          .setTimestamp()
      ],
      allowedMentions: { parse: [] }
    });
  } catch (error) {
    console.error('Falha ao registar incidente:', error);
  }
}

async function tratarMensagemSeguranca(message) {
  if (!message.guild || message.author.bot || !message.member) return;
  if (eFundador(message.member) || !seguranca.ativo) return;

  const agora = Date.now();
  const id = message.author.id;
  const conteudo = message.content || '';
  const urls = /(https?:\/\/|www\.)/i.test(conteudo);
  const convite = /(discord\.gg\/|discord\.com\/invite\/|discordapp\.com\/invite\/)/i.test(conteudo);
  const mencoes = message.mentions.users.size + message.mentions.roles.size;

  if (seguranca.antiConvites && convite) {
    await message.delete().catch(() => {});
    await registarIncidente(
      message.guild,
      '📨 Convite Discord bloqueado',
      `**Membro:** ${message.author.tag} (${id})\n**Canal:** <#${message.channel.id}>\n**Mensagem:** ${conteudo.slice(0, 800)}`
    );
    return;
  }

  if (seguranca.antiLinks && urls) {
    await message.delete().catch(() => {});
    await registarIncidente(
      message.guild,
      '🔗 Link bloqueado',
      `**Membro:** ${message.author.tag} (${id})\n**Canal:** <#${message.channel.id}>\n**Mensagem:** ${conteudo.slice(0, 800)}`
    );
    return;
  }

  if (seguranca.antiMencoes && mencoes >= 5) {
    await message.delete().catch(() => {});
    await registarIncidente(
      message.guild,
      '📢 Menções em massa bloqueadas',
      `**Membro:** ${message.author.tag} (${id})\n**Canal:** <#${message.channel.id}>\n**Menções detetadas:** ${mencoes}`
    );
    return;
  }

  if (seguranca.antiSpam) {
    const lista = (mensagensRecentes.get(id) || []).filter(t => agora - t < 7000);
    lista.push(agora);
    mensagensRecentes.set(id, lista);

    if (lista.length >= 6) {
      await message.delete().catch(() => {});
      await registarIncidente(
        message.guild,
        '🚫 Possível spam/flood detetado',
        `**Membro:** ${message.author.tag} (${id})\n**Canal:** <#${message.channel.id}>\nForam detetadas ${lista.length} mensagens em 7 segundos.`
      );

      const ultimoAviso = avisosRecentes.get(id) || 0;

      if (agora - ultimoAviso > 15000) {
        avisosRecentes.set(id, agora);

        await message.channel.send({
          content: `${message.author}, abranda o ritmo das mensagens para evitar spam.`,
          allowedMentions: { users: [id] }
        }).then(msg => setTimeout(() => msg.delete().catch(() => {}), 5000)).catch(() => {});
      }
    }
  }
}

client.on('messageCreate', async message => {
  try {
    await tratarMensagemSeguranca(message);
  } catch (error) {
    console.error('Erro no sistema de segurança:', error);
  }
});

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
    .addUserOption(o =>
      o.setName('membro')
        .setDescription('Membro que vai receber a multa')
        .setRequired(true)
    )
    .addStringOption(o =>
      o.setName('infracao')
        .setDescription('Pesquisa a infração')
        .setRequired(true)
        .setAutocomplete(true)
    )
    .addStringOption(o =>
      o.setName('observacoes')
        .setDescription('Observações adicionais')
        .setRequired(false)
        .setMaxLength(500)
    ),

  new SlashCommandBuilder()
    .setName('painel')
    .setDescription('Publica a Central de Serviços do Lisboa RP'),

  new SlashCommandBuilder()
    .setName('banco')
    .setDescription('Publica o painel bancário')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),

  new SlashCommandBuilder()
    .setName('configurar-escritorios')
    .setDescription('Configura as permissões dos escritórios')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  new SlashCommandBuilder()
    .setName('seguranca')
    .setDescription('Abre o painel de segurança do Lisboa RP'),

  // CARTÃO DE CIDADÃO
  new SlashCommandBuilder()
    .setName('emitir-cartao')
    .setDescription('Emite um Cartão de Cidadão para um membro')
    .addUserOption(o =>
      o.setName('membro')
        .setDescription('Cidadão que vai receber o cartão')
        .setRequired(true)
    )
    .addStringOption(o =>
      o.setName('nome')
        .setDescription('Nome completo do cidadão')
        .setRequired(true)
        .setMaxLength(100)
    )
    .addStringOption(o =>
      o.setName('nascimento')
        .setDescription('Data de nascimento (DD/MM/AAAA)')
        .setRequired(true)
        .setMaxLength(10)
    )
    .addStringOption(o =>
      o.setName('nacionalidade')
        .setDescription('Nacionalidade do cidadão')
        .setRequired(true)
        .setMaxLength(50)
    ),

  new SlashCommandBuilder()
    .setName('cartao')
    .setDescription('Consulta um Cartão de Cidadão')
    .addUserOption(o =>
      o.setName('membro')
        .setDescription('Membro cujo cartão pretendes consultar')
        .setRequired(false)
    )
].map(c => c.toJSON());

// =====================================
// ENTRADAS E SAÍDAS
// =====================================

async function obterCanalEntradasSaidas(guild) {
  const canal = await guild.channels.fetch(CANAL_ENTRADAS_SAIDAS).catch(() => null);

  if (!canal || !canal.isTextBased() || !canal.send) {
    console.error('Canal de entradas e saídas não encontrado.');
    return null;
  }

  return canal;
}

client.on('guildMemberAdd', async member => {
  try {
    const canal = await obterCanalEntradasSaidas(member.guild);
    if (!canal) return;

    const mensagem =
      '**BEM-VINDO AO LISBOA RP 🇵🇹**\n\n' +
      '🚔 Prepara-te para viver uma experiência única de Roleplay nas ruas de Lisboa! 🏙️ Cria a tua história, faz novas amizades, arranja emprego, entra para as forças policiais, torna-te um empresário de sucesso ou segue o teu próprio caminho pela cidade.\n\n' +
      '📜 **Antes de começares:**\n' +
      '・Lê as regras do servidor.\n' +
      '・Respeita todos os jogadores.\n' +
      '・Mantém sempre um Roleplay realista.\n' +
      '・veja central de serviços\n' +
      '・Diverte-te e ajuda a comunidade a crescer!\n\n' +
      '🚗 **A cidade espera por ti!** Escolhe o teu caminho, constrói o teu futuro e deixa a tua marca em Lisboa.\n\n' +
      '💙 **LISBOA RP — A TUA HISTÓRIA, A TUA CIDADE! 🇵🇹**\n\n' +
      '👑 Bom Roleplay e diverte-te!';

    const imagem = new EmbedBuilder()
      .setColor('#202735')
      .setThumbnail(member.user.displayAvatarURL({ extension: 'png', size: 128 }));

    await canal.send({
      content: mensagem,
      embeds: [imagem],
      allowedMentions: { parse: [] }
    });
  } catch (error) {
    console.error('Erro ao enviar mensagem de entrada:', error);
  }
});

client.on('guildMemberRemove', async member => {
  try {
    const canal = await obterCanalEntradasSaidas(member.guild);
    if (!canal) return;

    const totalMembros = member.guild.memberCount;

    const mensagem =
      '**ATÉ JÁ, CIDADÃO! 🇵🇹**\n\n' +
      '🌆 Um cidadão acabou de deixar o Lisboa RP.\n\n' +
      '💔 É sempre triste ver alguém partir, mas as portas da nossa cidade estarão sempre abertas para ti!\n\n' +
      '🚔 Esperamos que tenhas gostado da tua experiência, feito amizades e criado grandes histórias nas ruas de Lisboa.\n\n' +
      '💙 Obrigado por teres feito parte da nossa comunidade!\n\n' +
      '🏙️ LISBOA RP — A TUA HISTÓRIA, A TUA CIDADE!\n\n' +
      '👋 Até à próxima, cidadão! 🇵🇹\n\n' +
      `**Agora temos um a menos: ${totalMembros}**`;

    const imagem = new EmbedBuilder()
      .setColor('#202735')
      .setThumbnail(member.user.displayAvatarURL({ extension: 'png', size: 128 }));

    await canal.send({
      content: mensagem,
      embeds: [imagem],
      allowedMentions: { parse: [] }
    });
  } catch (error) {
    console.error('Erro ao enviar mensagem de saída:', error);
  }
});

// =====================================
// CONFIGURAR ESCRITÓRIOS
// =====================================

async function configurarEscritorios(interaction) {
  if (!interaction.memberPermissions.has(PermissionFlagsBits.ManageChannels)) {
    return interaction.reply({
      content: '❌ Não tens permissão para configurar os escritórios.',
      ephemeral: true
    });
  }

  await interaction.deferReply({ ephemeral: true });

  const resultados = [];

  for (const id of ESCRITORIOS) {
    try {
      const canal = await interaction.guild.channels.fetch(id);

      if (!canal || canal.type !== ChannelType.GuildVoice) {
        resultados.push(`❌ <#${id}> — Canal não encontrado ou não é de voz.`);
        continue;
      }

      await canal.permissionOverwrites.edit(interaction.guild.id, {
        ViewChannel: true,
        Connect: false
      });

      await canal.permissionOverwrites.edit(CARGO_FUNDADOR, {
        ViewChannel: true,
        Connect: true,
        Speak: true
      });

      await canal.permissionOverwrites.edit(CARGO_SUB_FUNDADOR, {
        ViewChannel: true,
        Connect: true,
        Speak: true
      });

      resultados.push(`✅ <#${id}> — Configurado com sucesso.`);
    } catch (error) {
      console.error(`Erro ao configurar o escritório ${id}:`, error);
      resultados.push(`❌ <#${id}> — Não foi possível configurar.`);
    }
  }

  await interaction.editReply({
    embeds: [
      criarEmbed('🏢 ESCRITÓRIOS | LISBOA RP', resultados.join('\n\n'), '#168653')
    ]
  });
}
// =====================================
// SISTEMA BANCÁRIO
// =====================================

let banco = { membros: {}, transacoes: [] };
let filaBanco = Promise.resolve();

function executarComBanco(funcao) {
  const resultado = filaBanco.then(funcao);
  filaBanco = resultado.catch(() => {});
  return resultado;
}

function validarConfiguracaoGitHub() {
  if (!GITHUB_TOKEN || !GITHUB_REPOSITORY) {
    throw new Error('Configura o GITHUB_TOKEN e GITHUB_REPOSITORY.');
  }
}

function urlFicheiroGitHub() {
  const [owner, repo] = GITHUB_REPOSITORY.split('/');
  if (!owner || !repo) throw new Error('GITHUB_REPOSITORY inválido.');

  return `https://api.github.com/repos/${owner}/${repo}/contents/${FICHEIRO_BANCO}`;
}

async function pedidoGitHub(url, opcoes = {}) {
  const resposta = await fetch(url, {
    ...opcoes,
    headers: {
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      ...(opcoes.headers || {})
    }
  });

  if (!resposta.ok) {
    const texto = await resposta.text();
    throw new Error(`GitHub API ${resposta.status}: ${texto}`);
  }

  if (resposta.status === 204) return null;
  return resposta.json();
}

async function carregarBanco() {
  validarConfiguracaoGitHub();

  const url = urlFicheiroGitHub();

  try {
    const dados = await pedidoGitHub(url);

    const conteudo = Buffer.from(
      dados.content.replace(/\n/g, ''),
      'base64'
    ).toString('utf8');

    const carregado = JSON.parse(conteudo);

    if (
      !carregado ||
      typeof carregado !== 'object' ||
      !carregado.membros ||
      !Array.isArray(carregado.transacoes)
    ) {
      throw new Error('O ficheiro do banco tem um formato inválido.');
    }

    banco = carregado;
    console.log('Banco carregado do GitHub com sucesso.');
  } catch (error) {
    if (error.message.includes('GitHub API 404')) {
      banco = { membros: {}, transacoes: [] };
      await guardarBanco();
      console.log('Novo ficheiro bancário criado.');
      return;
    }

    throw error;
  }
}

async function guardarBanco() {
  validarConfiguracaoGitHub();

  const url = urlFicheiroGitHub();
  const conteudo = Buffer.from(
    JSON.stringify(banco, null, 2),
    'utf8'
  ).toString('base64');

  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    let sha;

    try {
      const atual = await pedidoGitHub(url);
      sha = atual.sha;
    } catch (error) {
      if (!error.message.includes('GitHub API 404')) throw error;
    }

    const corpo = {
      message: 'Atualização automática do banco Lisboa RP',
      content: conteudo,
      ...(sha ? { sha } : {})
    };

    try {
      await pedidoGitHub(url, {
        method: 'PUT',
        body: JSON.stringify(corpo)
      });

      console.log('Banco guardado no GitHub.');
      return;
    } catch (error) {
      if (tentativa === 3) throw error;

      if (
        !error.message.includes('GitHub API 409') &&
        !error.message.includes('GitHub API 422')
      ) {
        throw error;
      }
    }
  }

  throw new Error('Não foi possível guardar o banco.');
}

function obterConta(id) {
  if (!banco.membros[id]) {
    banco.membros[id] = { saldo: 0, ultimoSalario: 0 };
  }

  return banco.membros[id];
}

function registarTransacao(tipo, origem, destino, valor, descricao) {
  banco.transacoes.unshift({
    tipo,
    origem,
    destino,
    valor,
    descricao,
    data: new Date().toISOString()
  });

  banco.transacoes = banco.transacoes.slice(0, 500);
}

async function guardarAlteracao() {
  await guardarBanco();
}

// =====================================
// SISTEMA DE CARTÃO DE CIDADÃO
// =====================================

let cartoes = {
  proximoNumero: 1,
  membros: {}
};

let filaCartoes = Promise.resolve();

function executarComCartoes(funcao) {
  const resultado = filaCartoes.then(funcao);
  filaCartoes = resultado.catch(() => {});
  return resultado;
}

function urlFicheiroCartoes() {
  const [owner, repo] = GITHUB_REPOSITORY.split('/');

  if (!owner || !repo) {
    throw new Error('GITHUB_REPOSITORY inválido.');
  }

  return `https://api.github.com/repos/${owner}/${repo}/contents/${FICHEIRO_CARTOES}`;
}

async function carregarCartoes() {
  validarConfiguracaoGitHub();

  try {
    const dados = await pedidoGitHub(urlFicheiroCartoes());

    const conteudo = Buffer.from(
      dados.content.replace(/\n/g, ''),
      'base64'
    ).toString('utf8');

    const carregado = JSON.parse(conteudo);

    if (
      !carregado ||
      !Number.isInteger(carregado.proximoNumero) ||
      carregado.proximoNumero < 1 ||
      !carregado.membros ||
      typeof carregado.membros !== 'object'
    ) {
      throw new Error('O ficheiro dos cartões tem um formato inválido.');
    }

    cartoes = carregado;

    console.log('Cartões de cidadão carregados com sucesso.');
  } catch (error) {
    if (error.message.includes('GitHub API 404')) {
      cartoes = {
        proximoNumero: 1,
        membros: {}
      };

      await guardarCartoes();

      console.log('Novo ficheiro de cartões criado.');
      return;
    }

    throw error;
  }
}

async function guardarCartoes() {
  validarConfiguracaoGitHub();

  const url = urlFicheiroCartoes();

  const conteudo = Buffer.from(
    JSON.stringify(cartoes, null, 2),
    'utf8'
  ).toString('base64');

  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    let sha;

    try {
      const atual = await pedidoGitHub(url);
      sha = atual.sha;
    } catch (error) {
      if (!error.message.includes('GitHub API 404')) {
        throw error;
      }
    }

    const corpo = {
      message: 'Atualização dos cartões de cidadão Lisboa RP',
      content: conteudo,
      ...(sha ? { sha } : {})
    };

    try {
      await pedidoGitHub(url, {
        method: 'PUT',
        body: JSON.stringify(corpo)
      });

      return;
    } catch (error) {
      if (tentativa === 3) throw error;

      if (
        !error.message.includes('GitHub API 409') &&
        !error.message.includes('GitHub API 422')
      ) {
        throw error;
      }
    }
  }

  throw new Error('Não foi possível guardar os cartões.');
}

// Apenas membros com o cargo Staff podem emitir cartões.
function podeEmitirCartao(interaction) {
  return interaction.member?.roles?.cache?.has(CARGO_STAFF) ?? false;
}

function criarEmbedCartao(membro, cartao) {
  return new EmbedBuilder()
    .setColor('#1677C8')
    .setTitle('🇵🇹 REPÚBLICA PORTUGUESA')
    .setDescription(
      '**LISBOA RP**\n' +
      '## CARTÃO DE CIDADÃO\n\n' +
      `**Nome completo:**\n${cartao.nome}\n\n` +
      `**Número de identificação:**\n\`${cartao.numero}\`\n\n` +
      `**Data de nascimento:**\n${cartao.nascimento}\n\n` +
      `**Nacionalidade:**\n${cartao.nacionalidade}\n\n` +
      `**Titular Discord:**\n${membro}\n\n` +
      '━━━━━━━━━━━━━━━━━━━━\n' +
      '*Documento de identificação para utilização no Lisboa RP.*'
    )
    .setThumbnail(
      membro.displayAvatarURL({
        extension: 'png',
        size: 256
      })
    )
    .setFooter({
      text: 'LISBOA RP • DOCUMENTO DE IDENTIFICAÇÃO'
    })
    .setTimestamp();
}

async function emitirCartao(interaction) {
  if (!podeEmitirCartao(interaction)) {
    return interaction.reply({
      content: '❌ Apenas membros com o cargo Staff podem emitir Cartões de Cidadão.',
      ephemeral: true
    });
  }

  const membro = interaction.options.getUser('membro');
  const nome = interaction.options.getString('nome').trim();
  const nascimento = interaction.options.getString('nascimento').trim();
  const nacionalidade = interaction.options.getString('nacionalidade').trim();

  if (membro.bot) {
    return interaction.reply({
      content: '❌ Não podes emitir um cartão para um bot.',
      ephemeral: true
    });
  }

  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(nascimento)) {
    return interaction.reply({
      content: '❌ A data de nascimento deve estar no formato DD/MM/AAAA.',
      ephemeral: true
    });
  }

  const [dia, mes, ano] = nascimento.split('/').map(Number);
  const data = new Date(ano, mes - 1, dia);

  if (
    data.getFullYear() !== ano ||
    data.getMonth() !== mes - 1 ||
    data.getDate() !== dia
  ) {
    return interaction.reply({
      content: '❌ A data de nascimento indicada não é válida.',
      ephemeral: true
    });
  }

  await interaction.deferReply({ ephemeral: true });

  await executarComCartoes(async () => {
    if (cartoes.membros[membro.id]) {
      return interaction.editReply({
        content:
          `❌ ${membro} já possui um Cartão de Cidadão.\n` +
          `Número: **${cartoes.membros[membro.id].numero}**`
      });
    }

    const copia = JSON.stringify(cartoes);

    const numero = `LR-${String(cartoes.proximoNumero).padStart(6, '0')}`;

    cartoes.membros[membro.id] = {
      numero,
      nome,
      nascimento,
      nacionalidade,
      emitidoPor: interaction.user.id,
      dataEmissao: new Date().toISOString()
    };

    cartoes.proximoNumero++;

    try {
      await guardarCartoes();
    } catch (error) {
      cartoes = JSON.parse(copia);
      throw error;
    }

    const embed = criarEmbedCartao(
      membro,
      cartoes.membros[membro.id]
    );

    await interaction.editReply({
      content: `✅ Cartão de Cidadão emitido com sucesso para ${membro}.`,
      embeds: [embed]
    });

    await registarIncidente(
      interaction.guild,
      '🇵🇹 Novo Cartão de Cidadão emitido',
      `**Titular:** ${membro}\n` +
      `**Nome:** ${nome}\n` +
      `**Número:** ${numero}\n` +
      `**Emitido por:** ${interaction.user}`,
      '#1677C8'
    );
  });
}

async function consultarCartao(interaction) {
  const membro = interaction.options.getUser('membro') || interaction.user;
  const cartao = cartoes.membros[membro.id];

  if (!cartao) {
    return interaction.reply({
      content: `❌ ${membro} ainda não possui um Cartão de Cidadão.`,
      ephemeral: true
    });
  }

  const embed = criarEmbedCartao(membro, cartao);

  await interaction.reply({
    embeds: [embed],
    ephemeral: true
  });
}

// =====================================
// EXECUTAR MULTA
// =====================================

async function executarMulta(interaction) {
  const membro = interaction.options.getUser('membro');
  const pesquisa = interaction.options.getString('infracao');
  const observacoes = interaction.options.getString('observacoes');

  const infracao = multas.find(
    m => m.nome.toLowerCase() === pesquisa.toLowerCase()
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
      { name: '👮 Agente responsável', value: `${interaction.user}` },
      { name: '👤 Infrator', value: `${membro}` },
      { name: '📋 Infração', value: infracao.nome },
      { name: '💶 Valor', value: `${infracao.valor}€` }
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
  const embed = criarEmbed(
    '🏛️ LISBOA RP | CENTRAL DE SERVIÇOS',
    'Bem-vindo à **Central de Serviços do Lisboa RP**!\n\n' +
    '🎧 **Suporte**\n' +
    'Precisas de ajuda? Acede ao nosso canal de suporte.\n\n' +
    '🔄 **Pedir Atualização**\n' +
    'Envia propostas para melhorar a cidade.'
  );

  const botoes = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel('Suporte')
      .setEmoji('🎧')
      .setStyle(ButtonStyle.Link)
      .setURL(`https://discord.com/channels/${GUILD_ID}/${CANAL_SUPORTE}`),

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

async function receberPedido(interaction) {
  const nome = interaction.fields.getTextInputValue('nome_atualizacao');
  const tipo = interaction.fields.getTextInputValue('tipo_atualizacao');
  const descricao = interaction.fields.getTextInputValue('descricao_atualizacao');

  const canal = await interaction.guild.channels
    .fetch(CANAL_PEDIDOS)
    .catch(() => null);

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
      { name: 'Membro', value: `${interaction.user}` },
      { name: 'Nome da atualização', value: nome },
      { name: 'Tipo', value: tipo },
      { name: 'Descrição', value: descricao }
    )
    .setFooter({ text: 'LISBOA RP • PEDIDOS DE ATUALIZAÇÃO' })
    .setTimestamp();

  await canal.send({
    embeds: [embed],
    allowedMentions: { parse: [] }
  });

  await interaction.reply({
    content: '✅ O teu pedido foi enviado à administração do Lisboa RP!',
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
// PAINEL BANCÁRIO
// =====================================

async function publicarBanco(interaction) {
  const embed = criarEmbed(
    '🏦 LISBOA RP | BANCO CENTRAL',
    'Bem-vindo ao banco oficial do Lisboa RP!\n\n' +
    '💶 Consulta o teu saldo.\n' +
    '💸 Transfere dinheiro para outros membros.\n' +
    '💳 Recebe o pagamento do teu cargo.\n' +
    '📜 Consulta o histórico das tuas transações.\n\n' +
    'Os pagamentos são disponibilizados de **36 em 36 horas**.'
  );

  const botoes = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('banco_saldo')
      .setLabel('Consultar Saldo')
      .setEmoji('💶')
      .setStyle(ButtonStyle.Primary),

    new ButtonBuilder()
      .setCustomId('banco_transferir')
      .setLabel('Transferir')
      .setEmoji('💸')
      .setStyle(ButtonStyle.Success),

    new ButtonBuilder()
      .setCustomId('banco_pagamento')
      .setLabel('Pagamento')
      .setEmoji('💳')
      .setStyle(ButtonStyle.Secondary),

    new ButtonBuilder()
      .setCustomId('banco_historico')
      .setLabel('Histórico')
      .setEmoji('📜')
      .setStyle(ButtonStyle.Secondary)
  );

  await interaction.reply({
    embeds: [embed],
    components: [botoes]
  });
}

// =====================================
// CONSULTAR SALDO
// =====================================

async function consultarSaldo(interaction) {
  await executarComBanco(async () => {
    const conta = obterConta(interaction.user.id);

    await interaction.reply({
      embeds: [
        criarEmbed(
          '💶 O TEU SALDO',
          `**Titular:** ${interaction.user}\n\n` +
          `**Saldo disponível:** ${conta.saldo.toLocaleString('pt-PT')}€`,
          '#168653'
        )
      ],
      ephemeral: true
    });
  });
}

// =====================================
// TRANSFERÊNCIAS
// =====================================

async function abrirTransferencia(interaction) {
  const seletor = new UserSelectMenuBuilder()
    .setCustomId('banco_selecionar_destinatario')
    .setPlaceholder('Escolhe o membro que vai receber o dinheiro')
    .setMinValues(1)
    .setMaxValues(1);

  await interaction.reply({
    content:
      '💸 **TRANSFERÊNCIA BANCÁRIA**\n\n' +
      'Escolhe o membro do servidor para quem queres transferir dinheiro:',
    components: [new ActionRowBuilder().addComponents(seletor)],
    ephemeral: true
  });
}

async function abrirFormularioValor(interaction) {
  const destinatarioId = interaction.values[0];

  if (destinatarioId === interaction.user.id) {
    return interaction.reply({
      content: '❌ Não podes transferir dinheiro para ti próprio.',
      ephemeral: true
    });
  }

  const destinatario = await interaction.guild.members
    .fetch(destinatarioId)
    .catch(() => null);

  if (!destinatario || destinatario.user.bot) {
    return interaction.reply({
      content: '❌ Não encontrei um membro válido.',
      ephemeral: true
    });
  }

  const modal = new ModalBuilder()
    .setCustomId(`banco_modal_transferir_${destinatarioId}`)
    .setTitle('Transferência bancária');

  const valor = new TextInputBuilder()
    .setCustomId('valor')
    .setLabel('Valor a transferir (€)')
    .setPlaceholder('Ex.: 500')
    .setStyle(TextInputStyle.Short)
    .setRequired(true)
    .setMaxLength(15);

  modal.addComponents(
    new ActionRowBuilder().addComponents(valor)
  );

  await interaction.showModal(modal);
}

async function processarTransferencia(interaction) {
  const destinatarioId = interaction.customId.replace(
    'banco_modal_transferir_',
    ''
  );

  const valor = Number(
    interaction.fields.getTextInputValue('valor').trim()
  );

  if (!/^\d{17,20}$/.test(destinatarioId)) {
    return interaction.reply({
      content: '❌ Destinatário inválido.',
      ephemeral: true
    });
  }

  if (!Number.isSafeInteger(valor) || valor <= 0) {
    return interaction.reply({
      content: '❌ Indica um valor inteiro válido superior a 0€.',
      ephemeral: true
    });
  }

  if (destinatarioId === interaction.user.id) {
    return interaction.reply({
      content: '❌ Não podes transferir dinheiro para ti próprio.',
      ephemeral: true
    });
  }

  const membro = await interaction.guild.members
    .fetch(destinatarioId)
    .catch(() => null);

  if (!membro || membro.user.bot) {
    return interaction.reply({
      content: '❌ Não encontrei um membro válido.',
      ephemeral: true
    });
  }

  await executarComBanco(async () => {
    const origem = obterConta(interaction.user.id);
    const destino = obterConta(destinatarioId);

    if (origem.saldo < valor) {
      return interaction.reply({
        content: '❌ Não tens saldo suficiente.',
        ephemeral: true
      });
    }

    const copia = JSON.stringify(banco);

    origem.saldo -= valor;
    destino.saldo += valor;

    registarTransacao(
      'Transferência',
      interaction.user.id,
      destinatarioId,
      valor,
      'Transferência entre membros'
    );

    try {
      await guardarAlteracao();
    } catch (error) {
      banco = JSON.parse(copia);
      throw error;
    }

    await interaction.reply({
      embeds: [
        criarEmbed(
          '✅ TRANSFERÊNCIA CONCLUÍDA',
          `**Destinatário:** ${membro.user}\n` +
          `**Valor:** ${valor.toLocaleString('pt-PT')}€\n\n` +
          `**Saldo restante:** ${banco.membros[interaction.user.id].saldo.toLocaleString('pt-PT')}€`,
          '#168653'
        )
      ],
      ephemeral: true
    });
  });
}

// =====================================
// PAGAMENTO / SALÁRIO
// =====================================

async function receberPagamento(interaction) {
  await executarComBanco(async () => {
    const membro = await interaction.guild.members.fetch(interaction.user.id);

    const cargosElegiveis = salarios
      .filter(salario => membro.roles.cache.has(salario.id))
      .sort((a, b) => b.valor - a.valor);

    if (cargosElegiveis.length === 0) {
      return interaction.reply({
        content: '❌ Não tens nenhum cargo com pagamento associado.',
        ephemeral: true
      });
    }

    const salario = cargosElegiveis[0];
    const conta = obterConta(interaction.user.id);
    const agora = Date.now();

    const tempoRestante =
      conta.ultimoSalario + INTERVALO_SALARIO - agora;

    if (tempoRestante > 0) {
      const horas = Math.floor(tempoRestante / 3600000);
      const minutos = Math.ceil((tempoRestante % 3600000) / 60000);

      return interaction.reply({
        content: `⏳ Já recebeste o teu pagamento. Volta daqui a **${horas}h ${minutos}min**.`,
        ephemeral: true
      });
    }

    const copia = JSON.stringify(banco);

    conta.saldo += salario.valor;
    conta.ultimoSalario = agora;

    registarTransacao(
      'Pagamento',
      'BANCO',
      interaction.user.id,
      salario.valor,
      `Pagamento de ${salario.nome}`
    );

    try {
      await guardarAlteracao();
    } catch (error) {
      banco = JSON.parse(copia);
      throw error;
    }

    await interaction.reply({
      embeds: [
        criarEmbed(
          '💳 PAGAMENTO RECEBIDO',
          `**Cargo:** ${salario.nome}\n` +
          `**Pagamento:** ${salario.valor.toLocaleString('pt-PT')}€\n\n` +
          `**Novo saldo:** ${banco.membros[interaction.user.id].saldo.toLocaleString('pt-PT')}€\n\n` +
          'Podes voltar a receber o pagamento daqui a 36 horas.',
          '#168653'
        )
      ],
      ephemeral: true
    });
  });
}

// =====================================
// HISTÓRICO
// =====================================

async function consultarHistorico(interaction) {
  await executarComBanco(async () => {
    const registos = banco.transacoes
      .filter(t =>
        t.origem === interaction.user.id ||
        t.destino === interaction.user.id
      )
      .slice(0, 10);

    if (registos.length === 0) {
      return interaction.reply({
        content: 'Ainda não tens transações registadas.',
        ephemeral: true
      });
    }

    const descricao = registos.map(t => {
      let sinal = '';

      if (t.destino === interaction.user.id) sinal = '+';
      if (t.origem === interaction.user.id) sinal = '-';

      return `**${t.tipo}** — ${sinal}${t.valor.toLocaleString('pt-PT')}€\n` +
        `${t.descricao}\n` +
        `<t:${Math.floor(new Date(t.data).getTime() / 1000)}:R>`;
    }).join('\n\n');

    await interaction.reply({
      embeds: [
        criarEmbed('📜 HISTÓRICO BANCÁRIO', descricao)
      ],
      ephemeral: true
    });
  });
}

// =====================================
// EVENTO DE INTERAÇÕES
// =====================================

client.on('interactionCreate', async interaction => {
  try {
    // AUTOCOMPLETE
    if (interaction.isAutocomplete()) {
      if (interaction.commandName === 'multar') {
        await tratarAutocomplete(interaction);
      }
      return;
    }

    // BOTÕES
    if (interaction.isButton()) {
      if (interaction.customId.startsWith('seguranca_')) {
        if (!eFundador(interaction.member)) {
          return interaction.reply({
            content: '❌ Apenas o Fundador e o Sub-Fundador podem controlar o Mega Modo de Segurança.',
            ephemeral: true
          });
        }

        switch (interaction.customId) {
          case 'seguranca_master':
            seguranca.ativo = !seguranca.ativo;
            break;

          case 'seguranca_spam':
            seguranca.antiSpam = !seguranca.antiSpam;
            break;

          case 'seguranca_links':
            seguranca.antiLinks = !seguranca.antiLinks;
            break;

          case 'seguranca_convites':
            seguranca.antiConvites = !seguranca.antiConvites;
            break;

          case 'seguranca_mencoes':
            seguranca.antiMencoes = !seguranca.antiMencoes;
            break;

          case 'seguranca_atualizar':
            break;
        }

        await interaction.update(criarPainelSeguranca());

        await registarIncidente(
          interaction.guild,
          '🛡️ Configuração de segurança alterada',
          `**Responsável:** ${interaction.user.tag}\n` +
          `**Ação:** ${interaction.customId}\n` +
          `**Estado geral:** ${seguranca.ativo ? 'Ativo' : 'Desativado'}`,
          '#1677C8'
        );

        return;
      }

      switch (interaction.customId) {
        case 'pedir_atualizacao':
          await abrirFormulario(interaction);
          break;

        case 'banco_saldo':
          await consultarSaldo(interaction);
          break;

        case 'banco_transferir':
          await abrirTransferencia(interaction);
          break;

        case 'banco_pagamento':
          await receberPagamento(interaction);
          break;

        case 'banco_historico':
          await consultarHistorico(interaction);
          break;
      }

      return;
    }

    // SELETOR DE MEMBROS
    if (interaction.isUserSelectMenu()) {
      if (interaction.customId === 'banco_selecionar_destinatario') {
        await abrirFormularioValor(interaction);
      }
      return;
    }

    // FORMULÁRIOS
    if (interaction.isModalSubmit()) {
      if (interaction.customId === 'formulario_atualizacao') {
        await receberPedido(interaction);
      }

      if (interaction.customId.startsWith('banco_modal_transferir_')) {
        await processarTransferencia(interaction);
      }

      return;
    }

    // COMANDOS
    if (!interaction.isChatInputCommand()) return;

    switch (interaction.commandName) {
      case 'regras':
        await interaction.reply({
          embeds: [criarEmbed('📜 REGRAS DE ROLEPLAY', regrasRP)]
        });
        break;

      case 'regras-discord':
        await interaction.reply({
          embeds: [criarEmbed('📜 REGRAS DO DISCORD', regrasDiscord)]
        });
        break;

      case 'regras-assaltos':
        await interaction.reply({
          embeds: [criarEmbed('🚨 REGRAS DE ASSALTOS', regrasAssaltos)]
        });
        break;

      case 'multar':
        await executarMulta(interaction);
        break;

      case 'painel':
        await publicarPainel(interaction);
        break;

      case 'banco':
        await publicarBanco(interaction);
        break;

      case 'configurar-escritorios':
        await configurarEscritorios(interaction);
        break;

      case 'seguranca':
        if (!eFundador(interaction.member)) {
          return interaction.reply({
            content: '❌ Apenas o Fundador e o Sub-Fundador podem abrir e controlar este painel.',
            ephemeral: true
          });
        }

        await interaction.reply({
          ...criarPainelSeguranca(),
          ephemeral: true
        });
        break;

      case 'emitir-cartao':
        await emitirCartao(interaction);
        break;

      case 'cartao':
        await consultarCartao(interaction);
        break;
    }
  } catch (error) {
    console.error('Erro ao executar interação:', error);

    if (interaction.isRepliable()) {
      const resposta = {
        content: 'Ocorreu um erro. A operação não foi concluída. A equipa técnica foi avisada.',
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
  console.log(`Canal de logs de segurança: ${CANAL_LOGS_SEGURANCA}`);
});

client.on('error', error => {
  console.error('Erro no cliente Discord:', error);
});

// =====================================
// INICIAR BOT
// =====================================

async function iniciarBot() {
  if (!TOKEN || !CLIENT_ID || !GUILD_ID) {
    throw new Error('Faltam variáveis de configuração do Discord.');
  }

  console.log('A carregar o banco...');
  await carregarBanco();

  console.log('A carregar os cartões de cidadão...');
  await carregarCartoes();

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
