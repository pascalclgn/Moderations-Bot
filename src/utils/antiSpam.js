const userMessages = new Map();

export function handleAntiSpam(msg) {
  const now = Date.now();
  const windowMs = 5000;
  const maxMessages = 5;

  const data = userMessages.get(msg.author.id) || [];
  const filtered = data.filter(ts => now - ts < windowMs);
  filtered.push(now);

  userMessages.set(msg.author.id, filtered);

  if (filtered.length > maxMessages) {
    msg.member.timeout(60_000, "Spam erkannt").catch(() => {});
    msg.channel.send(`${msg.author}, du wurdest wegen Spam kurzzeitig stummgeschaltet.`);
  }
}
