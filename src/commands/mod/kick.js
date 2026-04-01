import {
  SlashCommandBuilder,
  PermissionFlagsBits
} from "discord.js";
import { logEvent } from "../../utils/logger.js";

export const data = new SlashCommandBuilder()
  .setName("kick")
  .setDescription("Kicke einen User vom Server")
  .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
  .addUserOption(o =>
    o.setName("user")
     .setDescription("Der zu kickende User")
     .setRequired(true)
  )
  .addStringOption(o =>
    o.setName("reason")
     .setDescription("Grund für den Kick")
     .setRequired(false)
  );

export async function execute(interaction) {
  const user = interaction.options.getUser("user");
  const reason = interaction.options.getString("reason") || "Kein Grund angegeben";

  // Selbst-Kick verhindern
  if (user.id === interaction.user.id) {
    return interaction.reply({
      content: "Du kannst dich nicht selbst kicken.",
      ephemeral: true
    });
  }

  const member = await interaction.guild.members.fetch(user.id).catch(() => null);

  if (!member) {
    return interaction.reply({
      content: "User wurde nicht gefunden.",
      ephemeral: true
    });
  }

  // Rollen-Hierarchie prüfen (User > Moderator)
  if (member.roles.highest.position >= interaction.member.roles.highest.position) {
    return interaction.reply({
      content: "Du kannst diesen User nicht kicken.",
      ephemeral: true
    });
  }

  // Rollen-Hierarchie prüfen (User > Bot)
  if (member.roles.highest.position >= interaction.guild.members.me.roles.highest.position) {
    return interaction.reply({
      content: "Ich kann diesen User nicht kicken (Rollenhierarchie).",
      ephemeral: true
    });
  }

  // Kick durchführen
  const kicked = await member.kick(reason).catch(() => null);

  if (!kicked) {
    return interaction.reply({
      content: "Kick fehlgeschlagen.",
      ephemeral: true
    });
  }

  await interaction.reply(`👢 **${user.tag}** wurde gekickt.\nGrund: *${reason}*`);

  // Logging
  logEvent(
    interaction.guild,
    "👢 User gekickt",
    `**User:** ${user.tag} (${user.id})\n**Von:** ${interaction.user.tag}\n**Grund:** ${reason}`,
    "#ffcc00"
  );
}

// ⭐ WICHTIG: Default-Export für deinen Loader
export default { data, execute };
