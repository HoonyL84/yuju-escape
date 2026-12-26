"use strict";
const { createServer } = require("node:http");
const { networkInterfaces } = require("node:os");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const lan = process.argv.includes("--lan");
const base = "/";
const port = Number(process.env.PORT || (lan ? 4393 : 4394));
const host = lan ? "0.0.0.0" : "127.0.0.1";
const types = {
  "index.html": "text/html; charset=utf-8",
  "game.css": "text/css; charset=utf-8",
  "missions.js": "text/javascript; charset=utf-8",
  "themes.js": "text/javascript; charset=utf-8",
  "game.js": "text/javascript; charset=utf-8",
  "patissier-cover.svg": "image/svg+xml",
  "vet-cover.svg": "image/svg+xml",
  "magic-cover.svg": "image/svg+xml",
  "ocean-cover.svg": "image/svg+xml",
};
const assets = new Map(Object.entries(types).map(([file, type]) =>
  [base + (file === "index.html" ? "" : file), { type, body: readFileSync(join(__dirname, "dist", file)) }]));

function isPrivate(ip) {
  return /^(?:10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|127\.|::1$|::ffff:127\.|::ffff:10\.|::ffff:192\.168\.|::ffff:172\.(?:1[6-9]|2\d|3[01])\.)/.test(ip);
}

const server = createServer((req, res) => {
  const asset = assets.get(req.url?.split("?")[0]);
  if (!isPrivate(req.socket.remoteAddress || "") || !asset || !["GET", "HEAD"].includes(req.method)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, {
    "Content-Type": asset.type,
    "Content-Length": asset.body.length,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Content-Security-Policy": "default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
  });
  res.end(req.method === "HEAD" ? undefined : asset.body);
});

server.on("error", error => { console.error(error.message); process.exitCode = 1; });
server.listen(port, host, () => {
  console.log("PC: http://127.0.0.1:" + port + base);
  if (lan) for (const [name, entries] of Object.entries(networkInterfaces())) {
    for (const n of entries || []) {
      if (!n.internal && n.family === "IPv4" && isPrivate(n.address)) {
        console.log(name + ": http://" + n.address + ":" + port + base);
      }
    }
  }
});
