import dns from "node:dns";
import dotenv from "dotenv";
import app from "./src/app.js";
import http from "http"
import connectToDb from "./src/config/database.js";
import { initSoket } from "./src/sokets/server.soket.js";

dotenv.config();
dns.setDefaultResultOrder("ipv4first");

const httpServer=http.createServer(app)
initSoket(httpServer)

connectToDb();

// testAi();
const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
