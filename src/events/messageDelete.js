import { logEvent } from "../utils/logger.js";

export default async function messageDelete(message) {
  if (!message.guild || message.author?.bot) return;

  logEvent(
    message.guild,
    "🗑 Nachricht gelöscht",
    `**User:** ${message.author}\n**Channel:** ${message.channel}\n**Inhalt:**\n${message.content || "*Keine Daten*"}`
  );
}
