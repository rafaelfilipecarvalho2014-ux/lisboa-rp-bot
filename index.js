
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
// REGRAS
// ================================

const regrasRP = `
**1. Respeito**
Respeita todos os jogadores e membros.

**2. Meta Gaming (MG)**
Não utilizes informações obtidas fora do RP.

**3. Power Gaming (PG)**
Não realizes ações impossíveis ou irrealistas.

**4. Random Deathmatch (RDM)**
Não ataques jogadores sem motivo de RP.

**5. Vehicle Deathmatch (VDM)**
Não utilizes veículos para atropelar jogadores intencionalmente.

**6. Fear RP**
Valoriza a vida da tua personagem.

**7. Combat Logging**
Não saias do servidor para evitar uma situação de RP.

**8. Fail RP**
Não realizes ações que prejudiquem o realismo.

**9. Armas**
Respeita as regras de utilização e porte de armas do servidor.

**10. Assaltos**
Respeita as regras específicas dos assaltos.
`;

const regrasDiscord = `
**1.** Respeita todos os membros.
**2.** Não faças spam.
**3.** Não publiques conteúdos impróprios.
**4.** Não divulgues outros servidores sem autorização.
**5.** Utiliza os canais corretamente.
**6.** Evita menções desnecessárias.
**7.** Não utilizes nomes ou imagens ofensivas.
**8.** Respeita as regras de Roleplay.
**9.** Respeita a equipa administrativa.
**10.** Não explores bugs.
**11.** Não divulgues informações pessoais.
**12.** Utiliza o bom senso.
`;

const regrasAssaltos = `
**1.** A abordagem deve ser clara.
**2.** Dá oportunidade de reação à outra pessoa.
**3.** Respeita o Fear RP.
**4.** Não realizes RDM ou VDM.
**5.** Não utilizes informações externas.
**6.** Não forces ações impossíveis.
**7.** Respeita as regras relativas a reféns.
**8.** Cumpre os requisitos mínimos de polícia.
**9.** Respeita os cooldowns definidos.
**10.** Não utilizes bugs.
**11.** Não realizes assaltos em Safe Zones.
**12.** Respeita as decisões administrativas.
`;

// ================================
// LISTA DE MULTAS
// SEM CATEGORIAS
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
  { nome: 'Falta de respeito pelas regras de trânsito do RP', valor: 250 },

  // NOVAS MULTAS

  { nome: 'Condução sem atenção aos peões', valor: 200 },
  { nome: 'Não respeitar sinal de cedência de passagem', valor: 200 },
  { nome: 'Circular demasiado próximo de outro veículo', valor: 200 },
  { nome: 'Não parar perante ordem de STOP', valor: 300 },
  { nome: 'Desrespeito por sinal de proibição', valor: 200 },
  { nome: 'Utilização incorreta das luzes de cruzamento', valor: 150 },
  { nome: 'Circular com luzes apagadas durante a noite', valor: 250 },
  { nome: 'Não utilizar os quatro piscas em situação necessária', valor: 100 },
  { nome: 'Paragem repentina que provoque perigo', valor: 200 },
  { nome: 'Circular demasiado devagar sem justificação', valor: 150 },
  { nome: 'Não facilitar uma ultrapassagem', valor: 150 },
  { nome: 'Ultrapassar veículo prioritário em serviço', valor: 400 },
  { nome: 'Não respeitar instruções de agente regulador de trânsito', valor: 350 },
  { nome: 'Circular numa via reservada', valor: 300 },
  { nome: 'Utilizar indevidamente uma via de emergência', valor: 400 },
  { nome: 'Transitar em zona interdita', valor: 300 },
  { nome: 'Circular em zona de obras sem autorização', valor: 250 },
  { nome: 'Não respeitar sinalização temporária', valor: 250 },
  { nome: 'Estacionar junto a uma saída de emergência', valor: 350 },
  { nome: 'Estacionar a bloquear uma entrada', valor: 200 },
  { nome: 'Estacionar em local destinado a cargas e descargas', valor: 150 },
  { nome: 'Estacionar em zona de paragem de autocarros', valor: 250 },
  { nome: 'Parar sobre uma passagem de nível', valor: 400 },
  { nome: 'Circular com portas abertas', valor: 250 },
  { nome: 'Transportar carga mal acondicionada', valor: 300 },
  { nome: 'Transportar carga que ultrapasse os limites permitidos', valor: 350 },
  { nome: 'Não sinalizar carga saliente', valor: 250 },
  { nome: 'Conduzir motociclo sem capacete', valor: 350 },
  { nome: 'Transportar passageiro sem capacete', valor: 300 },
  { nome: 'Conduzir motociclo de forma irregular', valor: 300 },
  { nome: 'Circular com veículo demasiado danificado', valor: 350 },
  { nome: 'Conduzir com pneus em mau estado', valor: 300 },
  { nome: 'Circular com espelhos retrovisores danificados', valor: 150 },
  { nome: 'Circular com para-brisas danificado', valor: 200 },
  { nome: 'Não manter o veículo em condições de segurança', valor: 350 },
  { nome: 'Utilizar buzina de forma abusiva', valor: 150 },
  { nome: 'Fazer ruído excessivo com o veículo', valor: 200 },
  { nome: 'Realizar piões em via pública', valor: 450 },
  { nome: 'Participar em concentração ilegal de veículos', valor: 400 },
  { nome: 'Bloquear acesso a instalações de emergência', valor: 450 },
  { nome: 'Desrespeitar um corte de estrada', valor: 400 },
  { nome: 'Ultrapassar um bloqueio policial', valor: 600 },
  { nome: 'Ignorar indicações de desvio rodoviário', valor: 250 },
  { nome: 'Não respeitar uma zona de acidente sinalizada', valor: 300 },
  { nome: 'Circular em estrada encerrada', valor: 400 },
  { nome: 'Utilizar veículo para bloquear uma operação policial', valor: 500 },
  { nome: 'Fazer inversão de marcha de forma perigosa', valor: 300 },
  { nome: 'Não respeitar a prioridade dos ciclistas', valor: 200 },
  { nome: 'Circular em ciclovia com veículo motorizado', valor: 250 },
  { nome: 'Não respeitar distância lateral de segurança', valor: 200 },
  { nome: 'Desrespeitar regras de circulação em grupo', valor: 250 },
  { nome: 'Utilizar veículo sem autorização do proprietário', valor: 400 },
  { nome: 'Abandonar veículo após fiscalização', valor: 450 },
  { nome: 'Recusar cumprir instruções de segurança rodoviária', valor: 350 },
  { nome: 'Impedir a passagem de uma ambulância', valor: 500 },
  { nome: 'Impedir a passagem de um veículo dos bombeiros', valor: 500 },
  { nome: 'Impedir a passagem de um veículo policial', valor: 500 },
  { nome: 'Desrespeitar uma escolta policial', valor: 400 },
  { nome: 'Circular em zona de acesso condicionado', valor: 300 },
  { nome: 'Utilizar indevidamente um lugar de cargas e descargas', valor: 150 }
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
    throw error;
  }
}

// ================================
// EVENTO BOT ONLINE
// ================================

client.once('clientReady', () => {
  console.log(`Bot online: ${client.user.tag}`);
});

client.on('error', error => {
  console.error('Erro no cliente Discord:', error);
});

// ================================
// INTERAÇÕES
// ================================

client.on('interactionCreate', async interaction => {

  // AUTOCOMPLETE
  if (interaction.isAutocomplete()) {
    if (interaction.commandName !== 'multar') return;

    try {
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

    } catch (error) {
      // Interação expirada ou já respondida:
      // não deixar o bot terminar por causa disso.
      if (error.code !== 10062 && error.code !== 40060) {
        console.error('Erro no autocomplete:', error);
      }
    }

    return;
  }

  if (!interaction.isChatInputCommand()) return;

  try {

    // REGRAS RP
    if (interaction.commandName === 'regras') {
      const embed = new EmbedBuilder()
        .setColor(0x3498DB)
        .setTitle('📋 Regras de Roleplay')
        .setDescription(regrasRP)
        .setFooter({ text: 'LISBOA RP' });

      return await interaction.reply({ embeds: [embed] });
    }

    // REGRAS DISCORD
    if (interaction.commandName === 'regras-discord') {
      const embed = new EmbedBuilder()
        .setColor(0x5865F2)
        .setTitle('📋 Regras do Discord')
        .setDescription(regrasDiscord)
        .setFooter({ text: 'LISBOA RP' });

      return await interaction.reply({ embeds: [embed] });
    }

    // REGRAS ASSALTOS
    if (interaction.commandName === 'regras-assaltos') {
      const embed = new EmbedBuilder()
        .setColor(0xE67E22)
        .setTitle('🚨 Regras dos Assaltos')
        .setDescription(regrasAssaltos)
        .setFooter({ text: 'LISBOA RP' });

      return await interaction.reply({ embeds: [embed] });
    }

    // MULTAR
    if (interaction.commandName === 'multar') {
      const membro = interaction.options.getUser('membro');
      const nomeInfracao = interaction.options.getString('infracao');
      const observacoes = interaction.options.getString('observacoes');

      const multa = multas.find(
        item => item.nome === nomeInfracao
      );

      if (!multa) {
        return await interaction.reply({
          content: '❌ Infração não encontrada. Pesquisa novamente.',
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

      return await interaction.reply({
        embeds: [embed],
        allowedMentions: {
          users: [membro.id]
        }
      });
    }

  } catch (error) {
    console.error('Erro ao executar comando:', error);

    if (error.code !== 10062 && error.code !== 40060) {
      try {
        if (interaction.deferred) {
          await interaction.editReply({
            content: '❌ Ocorreu um erro ao executar o comando.'
          });
        } else if (!interaction.replied) {
          await interaction.reply({
            content: '❌ Ocorreu um erro ao executar o comando.',
            ephemeral: true
          });
        }
      } catch (replyError) {
        console.error('Não foi possível responder à interação:', replyError);
      }
    }
  }
});

// ================================
// INICIAR BOT
// ================================

async function iniciarBot() {
  if (
    !process.env.DISCORD_TOKEN ||
    !process.env.CLIENT_ID ||
    !process.env.GUILD_ID
  ) {
    console.error('Faltam variáveis de ambiente do bot.');
    process.exit(1);
  }

  await registarComandos();
  await client.login(process.env.DISCORD_TOKEN);
}

iniciarBot().catch(error => {
  console.error('Não foi possível iniciar o bot:', error);
  process.exit(1);
});
