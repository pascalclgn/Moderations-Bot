import { logEvent } from "../utils/logger.js";

export default async function guildBanRemove(ban) {
  logEvent(
    ban.guild,
    "♻ User entbannt",
    `**User:** ${ban.user.tag} (${ban.user.id})`
  );
}
