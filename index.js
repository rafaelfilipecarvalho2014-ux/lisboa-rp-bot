
const {
  SlashCommandBuilder,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle
} = require('discord.js');

const CANAL_SUPORTE = '1547754554714624118';
const CANAL_PEDIDOS = '1576337086225711265';

// COMANDO /PAINEL
const painelCommand = new SlashCommandBuilder()
  .setName('painel')
  .setDescription('Publica a Central de Serviços do Lisboa RP');

// PUBLICAR PAINEL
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
    .setFooter({
      text: 'LISBOA RP • CENTRAL DE SERVIÇOS'
    })
    .setTimestamp();

  const botoes = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel('Suporte')
      .setEmoji('🎧')
      .setStyle(ButtonStyle.Link)
      .setURL(
        `https://discord.com/channels/${interaction.guildId}/${CANAL_SUPORTE}`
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

// FORMULÁRIO DE ATUALIZAÇÃO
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

// RECEBER PEDIDO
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
        value: `${interaction.user} (${interaction.user.tag})`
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
    .setFooter({
      text: 'LISBOA RP • PEDIDOS DE ATUALIZAÇÃO'
    })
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

// ADICIONAR AO TEU EVENTO interactionCreate
async function tratarPainel(interaction) {
  try {
    if (interaction.isChatInputCommand() && interaction.commandName === 'painel') {
      await publicarPainel(interaction);
    }

    if (interaction.isButton() && interaction.customId === 'pedir_atualizacao') {
      await abrirFormulario(interaction);
    }

    if (interaction.isModalSubmit() && interaction.customId === 'formulario_atualizacao') {
      await receberPedido(interaction);
    }
  } catch (error) {
    console.error('Erro no painel:', error);

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({
        content: 'Ocorreu um erro. Tenta novamente mais tarde.',
        ephemeral: true
      }).catch(() => {});
    } else {
      await interaction.reply({
        content: 'Ocorreu um erro. Tenta novamente mais tarde.',
        ephemeral: true
      }).catch(() => {});
    }
  }
}

module.exports = {
  painelCommand,
  tratarPainel
};
