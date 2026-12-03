// Renders every directory manifest from canonical/listing.json, so the
// description, URL and icon are written once. Run: node build/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const l = JSON.parse(readFileSync(new URL("../canonical/listing.json", import.meta.url), "utf8"));
if (l.short.length > 100) throw new Error(`short is ${l.short.length} chars; the MCP Registry allows 100`);

const site = (source) =>
  `${l.site}?utm_source=${source}&utm_medium=${l.utm.medium}&utm_campaign=${l.utm.campaign}`;
const write = (path, value) => {
  const file = new URL(`../${path}`, import.meta.url);
  mkdirSync(new URL(".", file), { recursive: true });
  writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
  console.log("wrote", path);
};

write("server.json", {
  $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
  name: l.registryName,
  title: l.title,
  description: l.short,
  version: l.version,
  websiteUrl: site("mcp-registry"),
  repository: { url: l.repo, source: "github" },
  icons: [{ src: l.iconUrl, mimeType: "image/png", sizes: ["512x512"] }],
  remotes: [{ type: "streamable-http", url: l.server }],
});

write("gemini-extension.json", {
  name: l.name,
  version: l.version,
  description: l.short,
  contextFileName: "GEMINI.md",
  mcpServers: { [l.name]: { httpUrl: l.server } },
});

write("mcp.json", {
  $schema: "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json",
  mcpServers: { [l.name]: { type: "streamable-http", url: l.server } },
});

write("plugin.json", {
  $schema: "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
  name: l.name,
  version: l.version,
  description: l.short,
  author: l.author,
  homepage: site("hermes"),
  repository: l.repo,
  license: l.license,
  keywords: l.keywords,
  skills: "./skills/",
  mcpServers: "./mcp.json",
});

write(".cursor-plugin/plugin.json", {
  name: l.name,
  version: l.version,
  description: l.short,
  author: { name: l.author.name, email: l.author.email },
  homepage: site("cursor"),
  repository: l.repo,
  license: l.license,
  logo: l.iconPath,
  keywords: l.keywords,
  skills: "./skills/",
  mcpServers: "./mcp.json",
});

write("glama.json", { $schema: "https://glama.ai/mcp/schemas/server.json", maintainers: l.glamaMaintainers });

const cursorConfig = Buffer.from(JSON.stringify({ url: l.server })).toString("base64");
console.log("cursor deeplink: https://cursor.com/en/install-mcp?name=" + l.name + "&config=" + encodeURIComponent(cursorConfig));
