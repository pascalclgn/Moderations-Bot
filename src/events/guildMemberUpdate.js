import { logEvent } from "../utils/logger.js";

export default async function guildMemberUpdate(oldMember, newMember) {
  if (oldMember.communicationDisabledUntil !== newMember.communicationDisabledUntil) {
    if (newMember.communicationDisabledUntil) {
      logEvent(
        newMember.guild,
        "⏳ Timeout vergeben",
        `**User:** ${newMember.user.tag}\n**Bis:** ${newMember.communicationDisabledUntil}`
      );
    } else {
      logEvent(
        newMember.guild,
        "⏳ Timeout aufgehoben",
        `**User:** ${newMember.user.tag}`
      );
    }
  }
}
