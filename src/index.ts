import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import http from "http";
import authRoutes from "./routes/auth";
import { setupSocket } from "./socketServer";

dotenv.config();
const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/", (_, res) => res.send("Eden server running 🌿"));

mongoose
  .connect(process.env.MONGO_URI || "")
  .then(() => {
    server.listen(5000, () => console.log("Eden server 🌐 running on http://localhost:5000"));
    setupSocket(server, app);
  })
  .catch(console.error);
