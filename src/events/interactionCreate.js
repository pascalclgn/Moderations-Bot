import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder
} from "discord.js";

import Ticket from "../../database/models/Ticket.js";

export default async function interactionCreate(interaction) {
  // ============================
  // 🎭 REACTION ROLES
  // ============================
  if (interaction.isStringSelectMenu()) {
    if (interaction.customId === "reaction_roles") {
      const selected = interaction.values;
      const member = interaction.member;

      const allRoleIds = interaction.component.options.map(o => o.value);

      // Entferne alte Rollen
      for (const roleId of allRoleIds) {
        if (member.roles.cache.has(roleId)) {
          await member.roles.remove(roleId).catch(() => {});
        }
      }

      // Füge neue Rollen hinzu
      for (const roleId of selected) {
        await member.roles.add(roleId).catch(() => {});
      }

      return interaction.reply({
        content: "🎭 Deine Rollen wurden aktualisiert.",
        ephemeral: true
      });
    }
  }

  // ============================
  // 🎫 TICKET ERSTELLEN
  // ============================
  if (interaction.isButton() && interaction.customId === "create_ticket") {
    const guild = interaction.guild;
    const user = interaction.user;

    // Prüfen, ob Ticket existiert
    const existing = guild.channels.cache.find(
      c => c.name === `ticket-${user.id}`
    );

    if (existing) {
      return interaction.reply({
        content: "Du hast bereits ein offenes Ticket.",
        ephemeral: true
      });
    }

    // Channel erstellen
    const channel = await guild.channels.create({
      name: `ticket-${user.id}`,
      type: 0,
      permissionOverwrites: [
        {
          id: guild.id,
          deny: ["ViewChannel"]
        },
        {
          id: user.id,
          allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"]
        },
        {
          id: "1487832146684018759", // Support-Team
          allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"]
        }
      ]
    });

    // Ticket in DB speichern
    await Ticket.create({
      userId: user.id,
      channelId: channel.id,
      status: "open"
    });

    // Embed
    const embed = new EmbedBuilder()
      .setTitle("🎫 Ticket eröffnet")
      .setDescription(
        `Hallo ${user},\n\nEin Teammitglied wird sich gleich um dich kümmern.`
      )
      .setColor("#5865F2");

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId("close_ticket")
        .setLabel("Ticket schließen")
        .setEmoji("🔒")
        .setStyle(ButtonStyle.Danger)
    );

    await channel.send({ embeds: [embed], components: [row] });

    return interaction.reply({
      content: `Dein Ticket wurde erstellt: ${channel}`,
      ephemeral: true
    });
  }

  // ============================
  // 🔒 TICKET SCHLIESSEN
  // ============================
  if (interaction.isButton() && interaction.customId === "close_ticket") {
    const channel = interaction.channel;

    // DB aktualisieren
    await Ticket.findOneAndUpdate(
      { channelId: channel.id },
      { status: "closed" }
    );

    await interaction.reply({
      content: "🔒 Ticket wird geschlossen...",
      ephemeral: true
    });

    setTimeout(() => {
      channel.delete().catch(() => {});
    }, 3000);

    return;
  }

  // ============================
  // ⌨️ SLASH COMMANDS
  // ============================
  if (interaction.isChatInputCommand()) {
    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
      return interaction.reply({
        content: "Dieser Command existiert nicht.",
        ephemeral: true
      });
    }

    try {
      await command.execute(interaction);
    } catch (err) {
      console.error(err);
      return interaction.reply({
        content: "Beim Ausführen des Commands ist ein Fehler aufgetreten.",
        ephemeral: true
      });
    }
  }
}
