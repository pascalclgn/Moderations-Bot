import { logEvent } from "../utils/logger.js";

export default async function guildMemberRemove(member) {
  logEvent(
    member.guild,
    "📤 User hat den Server verlassen",
    `**User:** ${member.user.tag} (${member.id})`
  );
}
