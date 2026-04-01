import { logEvent } from "../utils/logger.js";

export default async function guildBanAdd(ban) {
  logEvent(
    ban.guild,
    "🔨 User gebannt",
    `**User:** ${ban.user.tag} (${ban.user.id})`
  );
}
