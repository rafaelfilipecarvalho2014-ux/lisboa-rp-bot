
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

// ==========================================
// CATÁLOGO DE MULTAS
// Valores fictícios para o Lisboa RP
// ==========================================

const multas = [

  // VELOCIDADE
  { nome: 'Excesso de velocidade', categoria: 'Velocidade', valor: 150 },
  { nome: 'Velocidade inadequada às condições da via', categoria: 'Velocidade', valor: 100 },
  { nome: 'Velocidade excessiva em zona urbana', categoria: 'Velocidade', valor: 175 },
  { nome: 'Velocidade excessiva em zona escolar', categoria: 'Velocidade', valor: 200 },
  { nome: 'Corridas ilegais', categoria: 'Velocidade', valor: 300 },
  { nome: 'Acelerações perigosas', categoria: 'Velocidade', valor: 150 },
  { nome: 'Travagens bruscas sem justificação', categoria: 'Velocidade', valor: 75 },
  { nome: 'Excesso de velocidade em zona residencial', categoria: 'Velocidade', valor: 125 },
  { nome: 'Excesso de velocidade em zona de obras', categoria: 'Velocidade', valor: 150 },
  { nome: 'Aceleração excessiva em zona urbana', categoria: 'Velocidade', valor: 100 },
  { nome: 'Condução demasiado rápida em zona de peões', categoria: 'Velocidade', valor: 175 },

  // SINALIZAÇÃO
  { nome: 'Desrespeito por sinal vermelho', categoria: 'Sinalização', valor: 150 },
  { nome: 'Desrespeito por sinal STOP', categoria: 'Sinalização', valor: 120 },
  { nome: 'Desrespeito por sinal de cedência de passagem', categoria: 'Sinalização', valor: 100 },
  { nome: 'Desrespeito por sinal de sentido proibido', categoria: 'Sinalização', valor: 150 },
  { nome: 'Desrespeito por sinal de direção obrigatória', categoria: 'Sinalização', valor: 100 },
  { nome: 'Desrespeito por sinalização temporária', categoria: 'Sinalização', valor: 125 },
  { nome: 'Desrespeito por sinalização horizontal', categoria: 'Sinalização', valor: 75 },
  { nome: 'Transposição de linha contínua', categoria: 'Sinalização', valor: 150 },
  { nome: 'Desrespeito por ordem de agente de autoridade', categoria: 'Sinalização', valor: 200 },
  { nome: 'Desrespeito por sinal de proibição de ultrapassar', categoria: 'Sinalização', valor: 125 },
  { nome: 'Desrespeito por sinal de limite de velocidade', categoria: 'Sinalização', valor: 150 },
  { nome: 'Desrespeito por sinal de passagem estreita', categoria: 'Sinalização', valor: 100 },
  { nome: 'Desrespeito por sinal de perigo', categoria: 'Sinalização', valor: 100 },
  { nome: 'Desrespeito por sinal de obrigação', categoria: 'Sinalização', valor: 100 },
  { nome: 'Circulação em zona de acesso condicionado', categoria: 'Sinalização', valor: 125 },

  // MANOBRAS
  { nome: 'Ultrapassagem perigosa', categoria: 'Manobras', valor: 150 },
  { nome: 'Ultrapassagem em local proibido', categoria: 'Manobras', valor: 125 },
  { nome: 'Ultrapassagem pela direita em situação proibida', categoria: 'Manobras', valor: 125 },
  { nome: 'Mudança de direção sem sinalização', categoria: 'Manobras', valor: 75 },
  { nome: 'Mudança de faixa perigosa', categoria: 'Manobras', valor: 100 },
  { nome: 'Marcha-atrás indevida', categoria: 'Manobras', valor: 100 },
  { nome: 'Inversão de marcha em local proibido', categoria: 'Manobras', valor: 125 },
  { nome: 'Manobra perigosa', categoria: 'Manobras', valor: 200 },
  { nome: 'Circulação em contramão', categoria: 'Manobras', valor: 200 },
  { nome: 'Não utilização dos indicadores de mudança de direção', categoria: 'Manobras', valor: 50 },
  { nome: 'Ultrapassagem sem condições de segurança', categoria: 'Manobras', valor: 175 },
  { nome: 'Mudança de faixa sem verificar segurança', categoria: 'Manobras', valor: 100 },
  { nome: 'Manobra que coloca outros condutores em perigo', categoria: 'Manobras', valor: 200 },
  { nome: 'Paragem brusca sem justificação', categoria: 'Manobras', valor: 75 },
  { nome: 'Circulação em faixa de sentido contrário', categoria: 'Manobras', valor: 175 },
  { nome: 'Utilização indevida de faixa BUS', categoria: 'Manobras', valor: 100 },

  // PRIORIDADES
  { nome: 'Falta de cedência de passagem', categoria: 'Prioridades', valor: 125 },
  { nome: 'Não parar perante passagem de peões', categoria: 'Prioridades', valor: 100 },
  { nome: 'Desrespeito pela prioridade em rotundas', categoria: 'Prioridades', valor: 125 },
  { nome: 'Desrespeito pela prioridade em cruzamentos', categoria: 'Prioridades', valor: 125 },
  { nome: 'Não facilitar a passagem a veículos de emergência', categoria: 'Prioridades', valor: 200 },
  { nome: 'Bloqueio de cruzamento', categoria: 'Prioridades', valor: 100 },
  { nome: 'Não respeitar a prioridade de veículos sobre carris', categoria: 'Prioridades', valor: 125 },
  { nome: 'Não ceder passagem a veículo prioritário', categoria: 'Prioridades', valor: 200 },
  { nome: 'Não respeitar prioridade numa passagem estreita', categoria: 'Prioridades', valor: 100 },
  { nome: 'Não facilitar a circulação de peões', categoria: 'Prioridades', valor: 100 },
  { nome: 'Bloquear passagem de veículos prioritários', categoria: 'Prioridades', valor: 175 },

  // ESTACIONAMENTO
  { nome: 'Estacionamento ilegal', categoria: 'Estacionamento', valor: 75 },
  { nome: 'Estacionamento em cima do passeio', categoria: 'Estacionamento', valor: 75 },
  { nome: 'Estacionamento em cima de passadeira', categoria: 'Estacionamento', valor: 125 },
  { nome: 'Estacionamento em segunda fila', categoria: 'Estacionamento', valor: 75 },
  { nome: 'Estacionamento em lugar reservado', categoria: 'Estacionamento', valor: 100 },
  { nome: 'Estacionamento em local proibido', categoria: 'Estacionamento', valor: 100 },
  { nome: 'Estacionamento em paragem de transportes públicos', categoria: 'Estacionamento', valor: 100 },
  { nome: 'Estacionamento em local destinado a emergência', categoria: 'Estacionamento', valor: 150 },
  { nome: 'Estacionamento a bloquear uma entrada', categoria: 'Estacionamento', valor: 100 },
  { nome: 'Obstrução da via pública', categoria: 'Estacionamento', valor: 125 },
  { nome: 'Estacionamento em ciclovia', categoria: 'Estacionamento', valor: 100 },
  { nome: 'Estacionamento em local destinado a pessoas com mobilidade reduzida', categoria: 'Estacionamento', valor: 150 },
  { nome: 'Estacionamento junto a cruzamento', categoria: 'Estacionamento', valor: 100 },
  { nome: 'Estacionamento junto a curva', categoria: 'Estacionamento', valor: 100 },
  { nome: 'Estacionamento em túnel', categoria: 'Estacionamento', valor: 125 },
  { nome: 'Estacionamento em ponte', categoria: 'Estacionamento', valor: 125 },
  { nome: 'Estacionamento em local de carga e descarga', categoria: 'Estacionamento', valor: 75 },
  { nome: 'Estacionamento em zona de circulação de emergência', categoria: 'Estacionamento', valor: 150 },
  { nome: 'Estacionamento a bloquear uma garagem', categoria: 'Estacionamento', valor: 100 },
  { nome: 'Estacionamento em zona de acesso exclusivo', categoria: 'Estacionamento', valor: 125 },

  // DOCUMENTAÇÃO
  { nome: 'Condução sem habilitação', categoria: 'Documentação', valor: 300 },
  { nome: 'Condução com habilitação não válida', categoria: 'Documentação', valor: 250 },
  { nome: 'Condução sem seguro obrigatório', categoria: 'Documentação', valor: 200 },
  { nome: 'Falta de documentos obrigatórios', categoria: 'Documentação', valor: 100 },
  { nome: 'Falta de identificação do veículo', categoria: 'Documentação', valor: 150 },
  { nome: 'Utilização de documentação irregular', categoria: 'Documentação', valor: 200 },
  { nome: 'Apresentação de documentos inválidos', categoria: 'Documentação', valor: 150 },
  { nome: 'Falta de identificação do condutor quando exigida', categoria: 'Documentação', valor: 100 },
  { nome: 'Utilização de matrícula pertencente a outro veículo', categoria: 'Documentação', valor: 250 },
  { nome: 'Condução com habilitação suspensa', categoria: 'Documentação', valor: 300 },

  // SEGURANÇA
  { nome: 'Não utilização do cinto de segurança', categoria: 'Segurança', valor: 100 },
  { nome: 'Não utilização de capacete', categoria: 'Segurança', valor: 100 },
  { nome: 'Transporte inadequado de passageiros', categoria: 'Segurança', valor: 100 },
  { nome: 'Transporte de passageiros em excesso', categoria: 'Segurança', valor: 150 },
  { nome: 'Utilização do telemóvel durante a condução', categoria: 'Segurança', valor: 125 },
  { nome: 'Condução sem atenção à estrada', categoria: 'Segurança', valor: 100 },
  { nome: 'Falta de iluminação obrigatória', categoria: 'Segurança', valor: 75 },
  { nome: 'Utilização indevida de máximos', categoria: 'Segurança', valor: 50 },
  { nome: 'Não sinalização de veículo imobilizado', categoria: 'Segurança', valor: 100 },
  { nome: 'Transporte de carga sem acondicionamento adequado', categoria: 'Segurança', valor: 125 },
  { nome: 'Carga a obstruir a visibilidade do condutor', categoria: 'Segurança', valor: 125 },
  { nome: 'Transporte de passageiros em local não permitido', categoria: 'Segurança', valor: 150 },
  { nome: 'Circulação com portas abertas', categoria: 'Segurança', valor: 100 },
  { nome: 'Falta de utilização de luzes em fraca visibilidade', categoria: 'Segurança', valor: 100 },
  { nome: 'Utilização de equipamento que prejudica a condução', categoria: 'Segurança', valor: 125 },

  // VEÍCULOS
  { nome: 'Veículo sem matrícula', categoria: 'Veículos', valor: 200 },
  { nome: 'Matrícula ilegível ou ocultada', categoria: 'Veículos', valor: 150 },
  { nome: 'Veículo sem inspeção obrigatória', categoria: 'Veículos', valor: 150 },
  { nome: 'Alterações ilegais no veículo', categoria: 'Veículos', valor: 150 },
  { nome: 'Veículo em condições inadequadas de circulação', categoria: 'Veículos', valor: 150 },
  { nome: 'Utilização de veículo não autorizado', categoria: 'Veículos', valor: 200 },
  { nome: 'Emissão excessiva de ruído', categoria: 'Veículos', valor: 100 },
  { nome: 'Derrame de carga na via pública', categoria: 'Veículos', valor: 125 },
  { nome: 'Pneus em condições inadequadas', categoria: 'Veículos', valor: 125 },
  { nome: 'Espelhos retrovisores em falta ou danificados', categoria: 'Veículos', valor: 75 },
  { nome: 'Para-brisas com danos que prejudicam a visibilidade', categoria: 'Veículos', valor: 100 },
  { nome: 'Sistema de iluminação avariado', categoria: 'Veículos', valor: 100 },
  { nome: 'Fuga de líquidos do veículo', categoria: 'Veículos', valor: 125 },
  { nome: 'Ruído excessivo provocado pelo veículo', categoria: 'Veículos', valor: 100 },

  // AUTOESTRADAS
  { nome: 'Circulação indevida pela berma', categoria: 'Autoestradas', valor: 150 },
  { nome: 'Circulação em sentido contrário', categoria: 'Autoestradas', valor: 250 },
  { nome: 'Paragem indevida na autoestrada', categoria: 'Autoestradas', valor: 150 },
  { nome: 'Marcha-atrás na autoestrada', categoria: 'Autoestradas', valor: 200 },
  { nome: 'Inversão de marcha na autoestrada', categoria: 'Autoestradas', valor: 250 },
  { nome: 'Entrada ou saída em local não autorizado', categoria: 'Autoestradas', valor: 150 },
  { nome: 'Circulação indevida no separador central', categoria: 'Autoestradas', valor: 200 },
  { nome: 'Circulação indevida na faixa da esquerda', categoria: 'Autoestradas', valor: 100 },
  { nome: 'Não manter distância de segurança em autoestrada', categoria: 'Autoestradas', valor: 125 },
  { nome: 'Paragem para embarque de passageiros em autoestrada', categoria: 'Autoestradas', valor: 175 },
  { nome: 'Circulação de veículo não autorizado em autoestrada', categoria: 'Autoestradas', valor: 200 },

  // ACIDENTES
  { nome: 'Não sinalização de acidente', categoria: 'Acidentes', valor: 100 },
  { nome: 'Não prestação de auxílio quando legalmente exigido', categoria: 'Acidentes', valor: 250 },
  { nome: 'Abandono do local do acidente', categoria: 'Acidentes', valor: 300 },
  { nome: 'Não comunicação de acidente quando exigida', categoria: 'Acidentes', valor: 125 },
  { nome: 'Obstrução da circulação após acidente', categoria: 'Acidentes', valor: 100 },
  { nome: 'Não disponibilizar dados após acidente', categoria: 'Acidentes', valor: 150 },
  { nome: 'Não colaborar na identificação de intervenientes', categoria: 'Acidentes', valor: 125 },
  { nome: 'Criar perigo adicional após acidente', categoria: 'Acidentes', valor: 150 },
  { nome: 'Remover veículo acidentado sem cumprir procedimentos exigidos', categoria: 'Acidentes', valor: 125 },

  // COMPORTAMENTO
  { nome: 'Condução perigosa', categoria: 'Comportamento', valor: 250 },
  { nome: 'Condução sob influência de álcool', categoria: 'Comportamento', valor: 300 },
  { nome: 'Condução sob influência de substâncias psicotrópicas', categoria: 'Comportamento', valor: 300 },
  { nome: 'Utilização indevida da buzina', categoria: 'Comportamento', valor: 50 },
  { nome: 'Desrespeito pelas autoridades', categoria: 'Comportamento', valor: 150 },
  { nome: 'Obstrução da atuação policial', categoria: 'Comportamento', valor: 200 },
  { nome: 'Abandono de veículo na via pública', categoria: 'Comportamento', valor: 100 },
  { nome: 'Fuga a fiscalização rodoviária', categoria: 'Comportamento', valor: 250 },
  { nome: 'Ameaças durante fiscalização rodoviária', categoria: 'Comportamento', valor: 200 },
  { nome: 'Tentativa de impedir fiscalização', categoria: 'Comportamento', valor: 200 },
  { nome: 'Recusa de cumprimento de ordem legítima', categoria: 'Comportamento', valor: 200 },
  { nome: 'Perturbação da circulação rodoviária', categoria: 'Comportamento', valor: 125 },
  { nome: 'Utilização abusiva de sinais sonoros', categoria: 'Comportamento', valor: 75 },

  // REGRAS INTERNAS RP
  { nome: 'Condução irrealista no Roleplay', categoria: 'Regras internas RP', valor: 100 },
  { nome: 'Utilização de veículo para provocar jogadores', categoria: 'Regras internas RP', valor: 150 },
  { nome: 'Estacionamento abusivo em zona de Roleplay', categoria: 'Regras internas RP', valor: 75 },
  { nome: 'Desrespeito por regras de trânsito do servidor', categoria: 'Regras internas RP', valor: 100 },
  { nome: 'Utilização indevida de veículo de emergência', categoria: 'Regras internas RP', valor: 200 },
  { nome: 'Utilização indevida de sinais luminosos de emergência', categoria: 'Regras internas RP', valor: 150 },
  { nome: 'Bloqueio intencional de vias', categoria: 'Regras internas RP', valor: 150 },
  { nome: 'Condução abusiva em zonas seguras', categoria: 'Regras internas RP', valor: 150 },
  { nome: 'Abandono de veículo em zona de ocorrência', categoria: 'Regras internas RP', valor: 100 },
  { nome: 'Bloqueio de acesso a hospital', categoria: 'Regras internas RP', valor: 150 },
  { nome: 'Bloqueio de acesso a esquadra', categoria: 'Regras internas RP', valor: 150 },
  { nome: 'Utilização indevida de estacionamento policial', categoria: 'Regras internas RP', valor: 125 },
  { nome: 'Desrespeito por zona de circulação de emergência', categoria: 'Regras internas RP', valor: 150 },
  { nome: 'Condução abusiva junto a uma ocorrência', categoria: 'Regras internas RP', valor: 125 },
  { nome: 'Utilização indevida de veículo oficial', categoria: 'Regras internas RP', valor: 200 },
  { nome: 'Bloqueio intencional de uma operação policial', categoria: 'Regras internas RP', valor: 200 }

];

// ==========================================
// REGRAS DO SERVIDOR
// ==========================================

const regrasRP = `
**1. Respeito**
Todos os jogadores devem respeitar os restantes membros e a equipa administrativa. Não são permitidos preconceito, assédio, ameaças ou comportamentos tóxicos.

**2. Metagaming (MG)**
É proibido utilizar informações obtidas fora do jogo dentro do Roleplay.

**3. Powergaming (PG)**
É proibido realizar ações impossíveis ou forçar resultados sem dar oportunidade de resposta.

**4. RDM**
É proibido atacar ou eliminar outro jogador sem uma razão válida dentro do Roleplay.

**5. VDM**
É proibido utilizar veículos como armas sem contexto válido de Roleplay.

**6. Fear RP**
Deves valorizar a vida da tua personagem e agir de forma adequada quando estiver ameaçada.

**7. Combat Logging**
É proibido sair do servidor para evitar uma situação de Roleplay.

**8. Fail RP**
Todas as ações devem ser lógicas e realistas.

**9. Utilização de armas**
Não utilizes armas sem contexto de Roleplay.

**10. Assaltos e crimes**
Os crimes devem ter contexto de Roleplay e respeitar as regras específicas de cada atividade.
`;

const regrasDiscord = `
**1. Respeito**
Não são permitidos insultos, assédio ou discriminação.

**2. Spam e flood**
É proibido enviar mensagens, emojis, imagens, menções ou comandos repetidamente.

**3. Conteúdo proibido**
Não são permitidos conteúdos NSFW, violência gráfica, conteúdos ilegais ou links maliciosos.

**4. Publicidade**
Não é permitida publicidade de outros servidores sem autorização.

**5. Canais**
Utiliza cada canal para a finalidade a que se destina.

**6. Menções**
É proibido abusar das menções @everyone, @here ou à equipa.

**7. Nomes e perfis**
Não são permitidos nomes ou perfis ofensivos nem imitação da equipa.

**8. Roleplay**
Não utilizes informações obtidas fora do jogo dentro do Roleplay.

**9. Equipa administrativa**
Respeita as decisões da equipa.

**10. Bugs e exploits**
Não utilizes bugs ou exploits para obter vantagens.

**11. Privacidade**
Não partilhes informações pessoais sem autorização.

**12. Bom senso**
Ajuda a manter uma comunidade saudável.
`;

const regrasAssaltos = `
**1. Abordagem**
Deve existir uma abordagem verbal clara.

**2. Tempo de reação**
A vítima deve ter tempo para reagir.

**3. Fear RP**
Todos devem respeitar o Fear RP.

**4. RDM e VDM**
Não são permitidos ataques sem contexto válido.

**5. Metagaming**
É proibido utilizar informações obtidas fora do jogo.

**6. Powergaming**
Não podes forçar ações sobre outros jogadores.

**7. Limites**
Os limites de dinheiro e objetos serão definidos pela Administração.

**8. Reféns**
A quantidade de reféns e as exigências devem respeitar as regras da Administração.

**9. Presença policial**
Poderá ser exigido um número mínimo de agentes em serviço.

**10. Intervalo entre assaltos**
Deve ser respeitado o tempo definido pela Administração.

**11. Bugs e safe zones**
É proibido utilizar bugs ou zonas seguras para obter vantagens.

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
        .setDescription('Pesquisa a infração pelo nome')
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

      const pesquisa = interaction.options
        .getFocused()
        .toLowerCase();

      const resultados = multas
        .filter(multa =>
          multa.nome.toLowerCase().includes(pesquisa) ||
          multa.categoria.toLowerCase().includes(pesquisa)
        )
        .slice(0, 25)
        .map(multa => ({
          name: `${multa.nome} — ${multa.valor}€`,
          value: multa.nome
        }));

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
        content: 'Essa infração não foi encontrada. Pesquisa e seleciona uma das opções disponíveis.',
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
        name: 'Categoria',
        value: multa.categoria,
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
