import { logEvent } from "../utils/logger.js";

export default async function guildMemberAdd(member) {
  logEvent(
    member.guild,
    "📥 User beigetreten",
    `**User:** ${member.user.tag} (${member.id})`
  );
}
