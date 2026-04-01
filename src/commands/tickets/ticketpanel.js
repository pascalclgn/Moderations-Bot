import {
  SlashCommandBuilder,
  PermissionFlagsBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("ticketpanel")
  .setDescription("Erstellt das Ticket-Panel")
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction) {
  const embed = new EmbedBuilder()
    .setTitle("🎫 Support Tickets")
    .setDescription("Klicke auf den Button, um ein Ticket zu eröffnen.")
    .setColor("#5865F2");

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId("create_ticket")
      .setLabel("Ticket erstellen")
      .setEmoji("🎫")
      .setStyle(ButtonStyle.Primary)
  );

  await interaction.reply({
    content: "Ticket‑Panel wurde erstellt.",
    ephemeral: true
  });

  await interaction.channel.send({ embeds: [embed], components: [row] });
}

// ⭐ WICHTIG: Default-Export für deinen Loader
export default { data, execute };
