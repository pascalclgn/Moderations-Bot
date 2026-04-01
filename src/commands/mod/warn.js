import {
  SlashCommandBuilder,
  PermissionFlagsBits
} from "discord.js";
import Warn from "../../../database/models/Warn.js";
import { logEvent } from "../../utils/logger.js";

export const data = new SlashCommandBuilder()
  .setName("warn")
  .setDescription("Verwarnt einen User")
  .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
  .addUserOption(o =>
    o.setName("user")
     .setDescription("User")
     .setRequired(true)
  )
  .addStringOption(o =>
    o.setName("reason")
     .setDescription("Grund")
     .setRequired(true)
  );

export async function execute(interaction) {
  const user = interaction.options.getUser("user");
  const reason = interaction.options.getString("reason");

  // Selbst-Warn verhindern
  if (user.id === interaction.user.id) {
    return interaction.reply({
      content: "Du kannst dich nicht selbst verwarnen.",
      ephemeral: true
    });
  }

  // Bots nicht verwarnen
  if (user.bot) {
    return interaction.reply({
      content: "Bots können nicht verwarnt werden.",
      ephemeral: true
    });
  }

  // Rollen-Hierarchie prüfen
  const member = await interaction.guild.members.fetch(user.id).catch(() => null);

  if (member && member.roles.highest.position >= interaction.member.roles.highest.position) {
    return interaction.reply({
      content: "Du kannst diesen User nicht verwarnen.",
      ephemeral: true
    });
  }

  // In DB speichern
  try {
    await Warn.create({
      userId: user.id,
      moderatorId: interaction.user.id,
      reason
    });
  } catch (err) {
    return interaction.reply({
      content: "Fehler beim Speichern der Verwarnung.",
      ephemeral: true
    });
  }

  await interaction.reply(`⚠️ **${user.tag}** wurde verwarnt.\nGrund: *${reason}*`);

  // Logging
  logEvent(
    interaction.guild,
    "⚠️ User verwarnt",
    `**User:** ${user.tag} (${user.id})\n**Von:** ${interaction.user.tag}\n**Grund:** ${reason}`,
    "#ffaa00"
  );
}

// ⭐ WICHTIG: Default-Export für deinen Loader
export default { data, execute };
