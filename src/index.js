import { Client, GatewayIntentBits, Partials, Collection } from "discord.js";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { connectDB } from "./utils/db.js";

dotenv.config();

// ===============================
// CLIENT INITIALISIEREN
// ===============================
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessageReactions
  ],
  partials: [
    Partials.Message,
    Partials.Channel,
    Partials.Reaction,
    Partials.GuildMember
  ]
});

client.commands = new Collection();

// ===============================
// COMMANDS LADEN (FEHLERFREI)
// ===============================
const commandsPath = path.join(process.cwd(), "src/commands");
const commandFolders = fs.readdirSync(commandsPath);

for (const folder of commandFolders) {
  const folderPath = path.join(commandsPath, folder);
  const files = fs.readdirSync(folderPath);

  for (const file of files) {
    if (!file.endsWith(".js")) continue;

    const commandModule = await import(`./commands/${folder}/${file}`);
    const command = commandModule.default;

    // Validierung
    if (!command || !command.data || !command.execute) {
      console.warn(`⚠️ Command in Datei "${file}" ist ungültig und wurde übersprungen.`);
      continue;
    }

    client.commands.set(command.data.name, command);
  }
}

// ===============================
// EVENTS LADEN (FEHLERFREI)
// ===============================
const eventsPath = path.join(process.cwd(), "src/events");
const eventFiles = fs.readdirSync(eventsPath);

for (const file of eventFiles) {
  if (!file.endsWith(".js")) continue;

  const eventModule = await import(`./events/${file}`);
  const event = eventModule.default;
  const eventName = file.replace(".js", "");

  if (typeof event !== "function") {
    console.warn(`⚠️ Event "${file}" hat keinen gültigen Default-Export und wurde übersprungen.`);
    continue;
  }

  client.on(eventName, (...args) => event(...args));
}

// ===============================
// DB VERBINDEN
// ===============================
connectDB();

// ===============================
// BOT STARTEN
// ===============================
client.once("ready", () => {
  console.log(`🛡 Moderations-Bot aktiv als ${client.user.tag}`);
});

client.login(process.env.TOKEN);
