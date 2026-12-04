
import express from "express";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import chatRouter from "./routes/chat.routes.js";
import documentRoutes from "./routes/document.routes.js";
import morgan from "morgan";
import cors from "cors";

import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendPath = path.resolve(__dirname, "../../Frontend/dist");

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      process.env.FRONTEND_URL
    ].filter(Boolean),
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    exposedHeaders: ["Chat-Id", "Chat-Title"],
  })
);

app.use("/api/auth", authRouter);
app.use("/api/chats", chatRouter);
app.use("/api/documents", documentRoutes);

// Serve React frontend
app.use(express.static(frontendPath));

// Handle React routes
app.get("/{*splat}", (req, res, next) => {
  if (req.path.startsWith("/api") || req.path.startsWith("/socket.io")) {
    return next();
  }

  res.sendFile(path.join(frontendPath, "index.html"));
});

export default app;
