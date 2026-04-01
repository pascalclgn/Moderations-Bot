import { EmbedBuilder } from "discord.js";
import fs from "fs";
import path from "path";

const configPath = path.join(process.cwd(), "src/config/config.json");
const config = JSON.parse(fs.readFileSync(configPath, "utf8"));

export async function logEvent(guild, title, description, color = "#5865F2") {
  if (!config.logChannel) {
    console.error("❌ Kein logChannel in config.json definiert!");
    return;
  }

  const channel = guild.channels.cache.get(config.logChannel);
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setTitle(title)
    .setDescription(description)
    .setColor(color)
    .setTimestamp();

  channel.send({ embeds: [embed] }).catch(() => {});
}
