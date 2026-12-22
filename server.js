const path = require("path");
const http = require("http");
const express = require("express");
const { WebSocketServer, WebSocket } = require("ws");

const app = express();
app.get("/", (_req, res) =>
  res.sendFile(path.join(__dirname, "index.html"))
);
app.get("/health", (_req, res) => res.json({ ok: true }));

const server = http.createServer(app);
const wss = new WebSocketServer({ server });
const clients = new Map(); // ws -> { room, role, name, id }

function send(ws, data) {
  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(data));
}
function peersIn(room) {
  return [...clients.entries()]
    .filter(([ws, p]) => ws.readyState === WebSocket.OPEN && p.room === room)
    .map(([ws, p]) => ({ id: p.id, role: p.role, name: p.name }));
}
function notifyRoom(room) {
  const peers = peersIn(room);
  for (const [ws, p] of clients.entries()) {
    if (p.room === room) send(ws, { type: "peers", peers });
  }
}

wss.on("connection", (ws) => {
  ws.on("message", (raw) => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }

    if (msg.type === "join") {
      const room = String(msg.room || "").trim().toUpperCase().slice(0, 24);
      const role = msg.role === "camera" ? "camera" : "viewer";
      const name = String(msg.name || (role === "camera" ? "Camera" : "Viewer")).trim().slice(0, 40);
      if (!/^[A-Z0-9-]{4,24}$/.test(room)) {
        send(ws, { type: "error", message: "Use a room code with 4–24 letters, numbers or hyphens." });
        return;
      }
      const id = Math.random().toString(36).slice(2, 10);
      clients.set(ws, { room, role, name, id });
      send(ws, { type: "joined", id, room, role });
      notifyRoom(room);
      return;
    }

    const sender = clients.get(ws);
    if (!sender || !msg.to || typeof msg.payload !== "object") return;
    const target = [...clients.entries()].find(([peerWs, p]) =>
      peerWs !== ws && p.id === msg.to && p.room === sender.room
    );
    if (target) send(target[0], {
      type: "signal",
      from: sender.id,
      fromName: sender.name,
      payload: msg.payload
    });
  });

  ws.on("close", () => {
    const p = clients.get(ws);
    clients.delete(ws);
    if (p) notifyRoom(p.room);
  });
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`MultiCam listening on ${port}`));
