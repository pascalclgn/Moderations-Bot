import {
  SlashCommandBuilder,
  PermissionFlagsBits
} from "discord.js";
import { logEvent } from "../../utils/logger.js";

export const data = new SlashCommandBuilder()
  .setName("ban")
  .setDescription("Bannt einen User vom Server")
  .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
  .addUserOption(o =>
    o.setName("user")
     .setDescription("Der zu bannende User")
     .setRequired(true)
  )
  .addStringOption(o =>
    o.setName("reason")
     .setDescription("Grund für den Ban")
     .setRequired(false)
  );

export async function execute(interaction) {
  const user = interaction.options.getUser("user");
  const reason = interaction.options.getString("reason") || "Kein Grund angegeben";

  // Selbst-Ban verhindern
  if (user.id === interaction.user.id) {
    return interaction.reply({
      content: "Du kannst dich nicht selbst bannen.",
      ephemeral: true
    });
  }

  const member = await interaction.guild.members.fetch(user.id).catch(() => null);

  // Rollen-Hierarchie prüfen
  if (member) {
    if (member.roles.highest.position >= interaction.member.roles.highest.position) {
      return interaction.reply({
        content: "Du kannst diesen User nicht bannen.",
        ephemeral: true
      });
    }

    if (member.roles.highest.position >= interaction.guild.members.me.roles.highest.position) {
      return interaction.reply({
        content: "Ich kann diesen User nicht bannen (Rollenhierarchie).",
        ephemeral: true
      });
    }
  }

  // Ban durchführen (egal ob Member existiert)
  await interaction.guild.members.ban(user.id, { reason }).catch(() => {
    return interaction.reply({
      content: "Ban fehlgeschlagen.",
      ephemeral: true
    });
  });

  await interaction.reply(`🔨 **${user.tag}** wurde gebannt.\nGrund: *${reason}*`);

  // Logging
  logEvent(
    interaction.guild,
    "🔨 User gebannt",
    `**User:** ${user.tag} (${user.id})\n**Von:** ${interaction.user.tag}\n**Grund:** ${reason}`,
    "#ff0000"
  );
}

// ⭐ WICHTIG: Default-Export für deinen Loader
export default { data, execute };
