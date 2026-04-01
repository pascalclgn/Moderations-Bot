import {
  SlashCommandBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  EmbedBuilder,
  PermissionFlagsBits
} from "discord.js";

export const data = new SlashCommandBuilder()
  .setName("reactionroles")
  .setDescription("Erstellt ein Reaction-Role Menü")
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
  .addStringOption(o =>
    o.setName("titel")
     .setDescription("Titel des Menüs")
     .setRequired(true)
  )
  .addStringOption(o =>
    o.setName("beschreibung")
     .setDescription("Beschreibung des Menüs")
     .setRequired(true)
  )
  .addStringOption(o =>
    o.setName("rollen")
     .setDescription("Format: RolleID=Name,RolleID=Name")
     .setRequired(true)
  );

export async function execute(interaction) {
  const titel = interaction.options.getString("titel");
  const beschreibung = interaction.options.getString("beschreibung");
  const rollenString = interaction.options.getString("rollen");

  // Rollen parsen
  const rollen = rollenString.split(",").map(r => {
    const [id, label] = r.split("=");
    return { id, label };
  });

  // Ungültige Rollen filtern
  const validRoles = rollen.filter(r => interaction.guild.roles.cache.get(r.id));

  if (validRoles.length === 0) {
    return interaction.reply({
      content: "Keine gültigen Rollen gefunden. Bitte überprüfe die IDs.",
      ephemeral: true
    });
  }

  const embed = new EmbedBuilder()
    .setTitle(titel)
    .setDescription(beschreibung)
    .setColor("#5865F2");

  const menu = new StringSelectMenuBuilder()
    .setCustomId("reaction_roles")
    .setPlaceholder("Wähle deine Rollen aus")
    .setMinValues(0)
    .setMaxValues(validRoles.length)
    .addOptions(
      validRoles.map(r => ({
        label: r.label,
        value: r.id
      }))
    );

  const row = new ActionRowBuilder().addComponents(menu);

  await interaction.reply({
    content: "Reaction‑Role Menü wurde erstellt.",
    ephemeral: true
  });

  await interaction.channel.send({ embeds: [embed], components: [row] });
}

// ⭐ WICHTIG: Default-Export für deinen Loader
export default { data, execute };
