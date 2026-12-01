#!/usr/bin/env node
// Serves one round of a style lab on your own computer: the voting page, the round's files, and its
// votes. Every vote and note is saved to votes.json in the round's folder as you make it, which is
// where your agent reads them. Node 18 or later, nothing to install.
//
//   node serve.mjs <round folder> [--port=4747]
//
// The round folder holds round.json (what's on the page) and the options' files (see SKILL.md).

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const dir = path.resolve(args.find((a) => !a.startsWith("--")) ?? ".");
const wanted = Number((args.find((a) => a.startsWith("--port=")) ?? "").split("=")[1]) || 4747;

if (!fs.existsSync(path.join(dir, "round.json"))) {
  console.error(`No round.json in ${dir}. Give the round's folder: node serve.mjs <round folder>`);
  process.exit(1);
}

const PAGE = path.join(here, "page.html");
const VOTES = path.join(dir, "votes.json");
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp",
  ".avif": "image/avif", ".mp4": "video/mp4", ".webm": "video/webm", ".mov": "video/quicktime", ".mp3": "audio/mpeg",
  ".wav": "audio/wav", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf",
  ".txt": "text/plain; charset=utf-8", ".md": "text/plain; charset=utf-8",
};

const send = (res, code, body, type = "text/plain; charset=utf-8") => {
  res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(body);
};

/** A file from the round's folder, with byte ranges so videos can seek. */
function file(req, res, p) {
  const stat = fs.statSync(p);
  const type = TYPES[path.extname(p).toLowerCase()] ?? "application/octet-stream";
  const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range ?? "");
  if (range && (range[1] || range[2])) {
    let start = range[1] ? Number(range[1]) : stat.size - Number(range[2]);
    let end = range[1] && range[2] ? Number(range[2]) : stat.size - 1;
    start = Math.max(0, start);
    end = Math.min(end, stat.size - 1);
    if (start > end) {
      res.writeHead(416, { "Content-Range": `bytes */${stat.size}` });
      return res.end();
    }
    res.writeHead(206, {
      "Content-Type": type, "Content-Length": end - start + 1, "Accept-Ranges": "bytes",
      "Content-Range": `bytes ${start}-${end}/${stat.size}`, "Cache-Control": "no-store",
    });
    return fs.createReadStream(p, { start, end }).pipe(res);
  }
  res.writeHead(200, { "Content-Type": type, "Content-Length": stat.size, "Accept-Ranges": "bytes", "Cache-Control": "no-store" });
  fs.createReadStream(p).pipe(res);
}

/** Saved whole or not at all, so a vote made mid-write never leaves half a file. */
function saveVotes(body) {
  const tmp = `${VOTES}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(body, null, 2) + "\n");
  fs.renameSync(tmp, VOTES);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const route = decodeURIComponent(url.pathname);

  if (route === "/api/votes") {
    res.setHeader("X-Style-Lab", "1");
    if (req.method === "GET") {
      return send(res, 200, fs.existsSync(VOTES) ? fs.readFileSync(VOTES) : "{}", TYPES[".json"]);
    }
    if (req.method === "PUT") {
      let raw = "";
      req.setEncoding("utf8");
      req.on("data", (c) => {
        raw += c;
        if (raw.length > 2_000_000) req.destroy();
      });
      req.on("end", () => {
        try {
          const body = JSON.parse(raw);
          if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("not an object");
          saveVotes(body);
          send(res, 204, "");
        } catch (err) {
          send(res, 400, `Votes not saved: ${err.message}`);
        }
      });
      return;
    }
    return send(res, 405, "GET or PUT");
  }

  if (req.method !== "GET" && req.method !== "HEAD") return send(res, 405, "GET only");
  if (route === "/" || route === "/index.html") return file(req, res, PAGE);

  // Anything else is a file in the round's folder, and never outside it.
  const p = path.resolve(dir, "." + route);
  if (p !== dir && !p.startsWith(dir + path.sep)) return send(res, 403, "Outside the round");
  if (!fs.existsSync(p) || !fs.statSync(p).isFile()) return send(res, 404, `Not in the round: ${route}`);
  file(req, res, p);
});

let port = wanted;
server.on("error", (err) => {
  if (err.code === "EADDRINUSE" && port < wanted + 20) server.listen(++port, "127.0.0.1");
  else {
    console.error(err.message);
    process.exit(1);
  }
});
server.on("listening", () => {
  console.log(`Style lab: http://localhost:${port}/`);
  console.log(`Votes save to ${VOTES}`);
  console.log("Leave this running while you vote. Ctrl+C stops it.");
});
server.listen(port, "127.0.0.1");
