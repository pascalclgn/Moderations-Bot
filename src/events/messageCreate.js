import { handleAntiSpam } from "../utils/antiSpam.js";

const badwords = ["fuck", "shit", "bastard"];

export default async function messageCreate(msg) {
  if (msg.author.bot) return;

  const content = msg.content.toLowerCase();

  // Auto-Mod
  if (badwords.some(w => content.includes(w))) {
    await msg.delete().catch(() => {});
    return msg.channel.send(`${msg.author}, bitte achte auf deine Wortwahl.`);
  }

  // Anti-Spam
  handleAntiSpam(msg);
}
