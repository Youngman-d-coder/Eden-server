import { Server } from "socket.io";
import http from "http";
import { Express } from "express";

interface Player {
  id: string;
  name: string;
  position: { x: number; y: number; z: number };
}

export function setupSocket(server: http.Server, app: Express) {
  const io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] },
  });

  const players: Record<string, Player> = {};

  io.on("connection", (socket) => {
    console.log(`🌍 Player connected: ${socket.id}`);

    socket.on("join", (name: string) => {
      players[socket.id] = {
        id: socket.id,
        name,
        position: { x: 0, y: 0, z: 0 },
      };
      io.emit("players", Object.values(players));
    });

    socket.on("move", (pos) => {
      if (players[socket.id]) {
        players[socket.id].position = pos;
        socket.broadcast.emit("playerMoved", players[socket.id]);
      }
    });

    socket.on("chat", (msg) => {
      io.emit("chat", { id: socket.id, name: players[socket.id]?.name, msg });
    });

    socket.on("disconnect", () => {
      delete players[socket.id];
      io.emit("players", Object.values(players));
      console.log(`❌ Player disconnected: ${socket.id}`);
    });
  });

  return io;
}
