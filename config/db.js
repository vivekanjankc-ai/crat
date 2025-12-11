import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

// Build SSL options only when explicitly enabled and the CA file is present.
const shouldUseSsl = String(process.env.DB_SSL || "").toLowerCase() === "true";
const caPath = process.env.DB_SSL_CA_PATH || "./certs/ca.pem";

let dialectOptions = {};
if (shouldUseSsl) {
  if (fs.existsSync(caPath)) {
    dialectOptions = {
      ssl: {
        ca: fs.readFileSync(caPath),
      },
    };
  } else {
    console.warn(
      `DB_SSL is true but CA file not found at ${caPath}; continuing without SSL.`
    );
  }
}

export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: "mysql",
    dialectOptions,
    logging: false,
  }
);
