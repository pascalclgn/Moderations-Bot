import { logEvent } from "../utils/logger.js";

export default async function messageUpdate(oldMsg, newMsg) {
  if (!newMsg.guild || newMsg.author?.bot) return;
  if (oldMsg.content === newMsg.content) return;

  logEvent(
    newMsg.guild,
    "✏ Nachricht bearbeitet",
    `**User:** ${newMsg.author}\n**Channel:** ${newMsg.channel}\n\n**Alt:**\n${oldMsg.content}\n\n**Neu:**\n${newMsg.content}`
  );
}
