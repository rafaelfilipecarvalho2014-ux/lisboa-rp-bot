
const {
  Client,
  GatewayIntentBits,
  REST,
  Routes,
  SlashCommandBuilder,
  EmbedBuilder
} = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// ================================
// REGRAS DO LISBOA RP
// ================================

const regrasRP = `
**1. Respeito**
Respeita todos os jogadores e membros da comunidade.

**2. Meta Gaming (MG)**
Não utilizes informações obtidas fora do RP dentro do jogo.

**3. Power Gaming (PG)**
Não realizes ações impossíveis ou irrealistas.

**4. Random Deathmatch (RDM)**
Não ataques ou elimines jogadores sem motivo de RP.

**5. Vehicle Deathmatch (VDM)**
Não utilizes veículos para atropelar jogadores intencionalmente.

**6. Fear RP**
Deves valorizar a vida da tua personagem e agir de forma realista perante situações de perigo.

**7. Combat Logging**
Não saias do servidor para evitar uma situação de RP.

**8. Fail RP**
Não realizes ações que prejudiquem o realismo do Roleplay.

**9. Armas**
Respeita as regras de utilização e porte de armas do servidor.

**10. Assaltos**
Os assaltos devem respeitar as regras específicas do servidor.
`;

const regrasDiscord = `
**1. Respeito**
É obrigatório respeitar todos os membros.

**2. Spam**
É proibido enviar mensagens repetidas ou em excesso.

**3. Conteúdo proibido**
Não publiques conteúdos impróprios ou ofensivos.

**4. Divulgação**
Não divulgues outros servidores sem autorização.

**5. Canais**
Utiliza cada canal para a sua finalidade.

**6. Menções**
Evita mencionar membros ou cargos sem necessidade.

**7. Perfil**
Não utilizes nomes ou imagens ofensivas.

**8. Roleplay**
Respeita as regras e a organização do Lisboa RP.

**9. Staff**
Respeita as decisões da equipa administrativa.

**10. Bugs e exploits**
Não explores nem abuses de erros do servidor.

**11. Privacidade**
Não divulgues informações pessoais de outros membros.

**12. Bom senso**
Utiliza o bom senso em todas as situações.
`;

const regrasAssaltos = `
**1. Abordagem**
A abordagem deve ser clara e compreensível.

**2. Tempo de reação**
Dá oportunidade à outra pessoa para reagir à abordagem.

**3. Fear RP**
Todos devem valorizar a vida da personagem.

**4. RDM e VDM**
Não é permitido utilizar violência sem motivo de RP.

**5. Meta Gaming**
Não utilizes informações externas durante o assalto.

**6. Power Gaming**
Não forces ações impossíveis.

**7. Reféns**
Respeita as regras do servidor relativas a reféns.

**8. Polícia**
Respeita os requisitos mínimos de polícia definidos pela administração.

**9. Cooldown**
Respeita os intervalos entre assaltos definidos pelo servidor.

**10. Bugs**
Não utilizes bugs para obter vantagens.

**11. Safe Zones**
Não realizes assaltos em zonas protegidas.

**12. Decisões administrativas**
As decisões da administração devem ser respeitadas.
`;

// ================================
// LISTA DE MULTAS
// Sem categorias
// ================================

const multas = [
  { nome: 'Excesso de velocidade', valor: 250 },
  { nome: 'Velocidade excessiva em zona urbana', valor: 350 },
  { nome: 'Velocidade excessiva em zona escolar', valor: 450 },
  { nome: 'Velocidade excessiva em zona residencial', valor: 350 },
  { nome: 'Condução perigosa', valor: 500 },
  { nome: 'Condução imprudente', valor: 400 },
  { nome: 'Condução agressiva', valor: 450 },
  { nome: 'Participação em corridas ilegais', valor: 700 },
  { nome: 'Não adaptação da velocidade às condições da via', valor: 250 },
  { nome: 'Travagem brusca sem justificação', valor: 150 },

  { nome: 'Desrespeito pelo sinal vermelho', valor: 300 },
  { nome: 'Desrespeito pelo sinal STOP', valor: 250 },
  { nome: 'Desrespeito pelo sinal de cedência de passagem', valor: 200 },
  { nome: 'Desrespeito pela sinalização vertical', valor: 200 },
  { nome: 'Desrespeito pela sinalização horizontal', valor: 150 },
  { nome: 'Circulação em sentido proibido', valor: 400 },
  { nome: 'Desrespeito pela linha contínua', valor: 250 },
  { nome: 'Não utilização dos indicadores de mudança de direção', valor: 100 },
  { nome: 'Mudança de direção irregular', valor: 200 },
  { nome: 'Mudança de via sem sinalização', valor: 150 },
  { nome: 'Não cumprimento das regras de ultrapassagem', valor: 300 },
  { nome: 'Ultrapassagem em local proibido', valor: 350 },
  { nome: 'Ultrapassagem pela direita', valor: 250 },
  { nome: 'Circulação em faixa de rodagem proibida', valor: 300 },

  { nome: 'Estacionamento em local proibido', valor: 150 },
  { nome: 'Estacionamento em cima do passeio', valor: 200 },
  { nome: 'Estacionamento em segunda fila', valor: 200 },
  { nome: 'Estacionamento em lugar reservado', valor: 250 },
  { nome: 'Estacionamento em passagem para peões', valor: 250 },
  { nome: 'Estacionamento em cruzamento', valor: 200 },
  { nome: 'Estacionamento em curva', valor: 200 },
  { nome: 'Estacionamento em local de emergência', valor: 400 },
  { nome: 'Paragem em local proibido', valor: 150 },
  { nome: 'Abandono de veículo na via pública', valor: 300 },
  { nome: 'Obstrução da circulação rodoviária', valor: 300 },

  { nome: 'Não utilização do cinto de segurança', valor: 200 },
  { nome: 'Utilização do telemóvel durante a condução', valor: 250 },
  { nome: 'Condução sem atenção à estrada', valor: 250 },
  { nome: 'Transporte irregular de passageiros', valor: 250 },
  { nome: 'Excesso de passageiros no veículo', valor: 300 },
  { nome: 'Não cedência de passagem a peões', valor: 250 },
  { nome: 'Não cedência de passagem a veículos prioritários', valor: 400 },
  { nome: 'Desrespeito pela distância de segurança', valor: 200 },
  { nome: 'Não utilização de equipamento de segurança obrigatório', valor: 200 },

  { nome: 'Condução sem carta de condução', valor: 700 },
  { nome: 'Condução com carta de condução inválida', valor: 500 },
  { nome: 'Circulação com documentação irregular', valor: 300 },
  { nome: 'Falta de identificação do veículo', valor: 200 },
  { nome: 'Circulação com matrícula ilegível', valor: 250 },
  { nome: 'Circulação sem matrícula', valor: 400 },
  { nome: 'Falta de seguro obrigatório', valor: 500 },
  { nome: 'Inspeção do veículo em falta', valor: 300 },

  { nome: 'Circulação com veículo em mau estado', valor: 300 },
  { nome: 'Circulação com iluminação defeituosa', valor: 200 },
  { nome: 'Circulação sem luzes obrigatórias', valor: 250 },
  { nome: 'Utilização indevida de luzes', valor: 200 },
  { nome: 'Utilização indevida de sinais sonoros', valor: 150 },
  { nome: 'Escape excessivamente ruidoso', valor: 250 },
  { nome: 'Alterações ilegais ao veículo', valor: 400 },
  { nome: 'Condução de veículo não autorizado', valor: 500 },
  { nome: 'Derrame de combustível ou outros líquidos na via', valor: 350 },

  { nome: 'Não sinalização de acidente', valor: 250 },
  { nome: 'Abandono do local de acidente', valor: 600 },
  { nome: 'Não prestação de auxílio quando exigido', valor: 500 },
  { nome: 'Não comunicação de acidente quando exigido', valor: 300 },
  { nome: 'Obstrução de operações de emergência', valor: 500 },
  { nome: 'Desrespeito pelas indicações das autoridades', valor: 400 },

  { nome: 'Agressividade verbal durante fiscalização', valor: 200 },
  { nome: 'Desobediência a ordem legítima de paragem', valor: 600 },
  { nome: 'Fuga durante fiscalização', valor: 700 },
  { nome: 'Tentativa de evitar fiscalização', valor: 500 },
  { nome: 'Perturbação da ordem pública', valor: 350 },
  { nome: 'Comportamento antidesportivo durante RP', valor: 250 },
  { nome: 'Desrespeito pelas regras internas do servidor', valor: 200 },
  { nome: 'Utilização indevida de veículo de emergência', valor: 500 },
  { nome: 'Falsa identificação perante autoridade', valor: 400 },
  { nome: 'Falsa comunicação de ocorrência', valor: 500 },
  { nome: 'Obstrução da atividade policial', valor: 450 },

  { nome: 'Circulação indevida em autoestrada', valor: 350 },
  { nome: 'Inversão de marcha em autoestrada', valor: 500 },
  { nome: 'Paragem indevida em autoestrada', valor: 300 },
  { nome: 'Circulação na berma sem justificação', valor: 300 },
  { nome: 'Marcha atrás em autoestrada', valor: 450 },
  { nome: 'Não utilização das vias de aceleração ou desaceleração', valor: 200 },

  { nome: 'Não respeitar a prioridade numa rotunda', valor: 250 },
  { nome: 'Circulação incorreta numa rotunda', valor: 200 },
  { nome: 'Bloqueio de cruzamento', valor: 200 },
  { nome: 'Não respeitar a prioridade à direita', valor: 200 },
  { nome: 'Circulação sobre passeio', valor: 300 },
  { nome: 'Circulação em zona pedonal', valor: 300 },
  { nome: 'Não respeitar passagem para peões', valor: 250 },

  { nome: 'Realização de manobras perigosas', valor: 450 },
  { nome: 'Derrapagens intencionais em via pública', valor: 400 },
  { nome: 'Cavalinhos ou manobras perigosas com motociclo', valor: 400 },
  { nome: 'Condução em ziguezague', valor: 300 },
  { nome: 'Marcha atrás perigosa', valor: 300 },
  { nome: 'Inversão de marcha em local proibido', valor: 250 },
  { nome: 'Bloqueio intencional da via', valor: 400 },
  { nome: 'Condução fora da faixa de rodagem', valor: 300 },

  { nome: 'Desrespeito por ordem de agente de autoridade', valor: 400 },
  { nome: 'Recusa de identificação em situação prevista pelas regras RP', valor: 350 },
  { nome: 'Interferência numa operação policial', valor: 450 },
  { nome: 'Desrespeito por perímetro de segurança', valor: 400 },
  { nome: 'Entrada em zona restrita sem autorização', valor: 350 },
  { nome: 'Utilização indevida de sirenes', valor: 300 },
  { nome: 'Utilização indevida de luzes de emergência', valor: 300 },
  { nome: 'Falta de respeito pelas regras de trânsito do RP', valor: 250 }
];

// ================================
// COMANDOS
// ================================

const comandos = [
  new SlashCommandBuilder()
    .setName('regras')
    .setDescription('Mostra as regras de Roleplay do Lisboa RP'),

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
    )
].map(comando => comando.toJSON());

// ================================
// REGISTAR COMANDOS
// ================================

const rest = new REST({ version: '10' })
  .setToken(process.env.DISCORD_TOKEN);

async function registarComandos() {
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
  } catch (error) {
    console.error('Erro ao registar comandos:', error);
  }
}

// ================================
// BOT ONLINE
// ================================

client.once('clientReady', () => {
  console.log(`Bot online: ${client.user.tag}`);
});

// ================================
// AUTOCOMPLETE DAS MULTAS
// ================================

client.on('interactionCreate', async interaction => {
  if (interaction.isAutocomplete()) {
    if (interaction.commandName !== 'multar') return;

    const pesquisa = interaction.options
      .getFocused()
      .toLowerCase();

    const resultados = multas
      .filter(multa =>
        multa.nome.toLowerCase().includes(pesquisa)
      )
      .slice(0, 25);

    await interaction.respond(
      resultados.map(multa => ({
        name: `${multa.nome} — ${multa.valor}€`,
        value: multa.nome
      }))
    );
  }

  // ================================
  // COMANDOS DE TEXTO
  // ================================

  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'regras') {
    const embed = new EmbedBuilder()
      .setColor(0x3498db)
      .setTitle('📋 Regras de Roleplay')
      .setDescription(regrasRP)
      .setFooter({ text: 'LISBOA RP' });

    return interaction.reply({ embeds: [embed] });
  }

  if (interaction.commandName === 'regras-discord') {
    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle('📋 Regras do Discord')
      .setDescription(regrasDiscord)
      .setFooter({ text: 'LISBOA RP' });

    return interaction.reply({ embeds: [embed] });
  }

  if (interaction.commandName === 'regras-assaltos') {
    const embed = new EmbedBuilder()
      .setColor(0xE67E22)
      .setTitle('🚨 Regras dos Assaltos')
      .setDescription(regrasAssaltos)
      .setFooter({ text: 'LISBOA RP' });

    return interaction.reply({ embeds: [embed] });
  }

  // ================================
  // COMANDO MULTAR
  // ================================

  if (interaction.commandName === 'multar') {
    const membro = interaction.options.getUser('membro');
    const nomeInfracao = interaction.options.getString('infracao');
    const observacoes = interaction.options.getString('observacoes');

    const multa = multas.find(
      item => item.nome === nomeInfracao
    );

    if (!multa) {
      return interaction.reply({
        content: '❌ Infração não encontrada. Pesquisa novamente pelo nome.',
        ephemeral: true
      });
    }

    const embed = new EmbedBuilder()
      .setColor(0xE74C3C)
      .setTitle('🚨 NOVA MULTA — LISBOA RP')
      .addFields(
        {
          name: '👮 Agente responsável',
          value: `${interaction.user}`,
          inline: true
        },
        {
          name: '👤 Infrator',
          value: `${membro}`,
          inline: true
        },
        {
          name: '📄 Infração',
          value: multa.nome,
          inline: false
        },
        {
          name: '💰 Valor da multa',
          value: `${multa.valor}€`,
          inline: true
        }
      )
      .setFooter({
        text: 'LISBOA RP — Sistema de multas'
      })
      .setTimestamp();

    if (observacoes) {
      embed.addFields({
        name: '📝 Observações',
        value: observacoes,
        inline: false
      });
    }

    return interaction.reply({
      embeds: [embed],
      allowedMentions: {
        users: [membro.id]
      }
    });
  }
});

// ================================
// INICIAR BOT
// ================================

async function iniciarBot() {
  if (!process.env.DISCORD_TOKEN ||
      !process.env.CLIENT_ID ||
      !process.env.GUILD_ID) {
    console.error('Faltam variáveis de ambiente do bot.');
    process.exit(1);
  }

  await registarComandos();
  await client.login(process.env.DISCORD_TOKEN);
}

iniciarBot();
