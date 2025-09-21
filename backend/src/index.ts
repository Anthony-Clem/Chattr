import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.route.js";
import { config } from "./config/env.config.js";

const app = express();
const PORT = config.PORT;
const BASE_PATH = config.BASE_PATH;
const ENVIRONMENT = config.NODE_ENV;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.use(`${BASE_PATH}/auth`, authRoutes);

if (ENVIRONMENT === "production") {
  const distPath = path.join(__dirname, "../../frontend/dist");

  app.use(express.static(distPath));

  app.get(/.*/, (_, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${ENVIRONMENT}`);
});
