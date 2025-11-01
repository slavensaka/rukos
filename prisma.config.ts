import { config } from "dotenv";
import { defineConfig, env } from "prisma/config";

// Load .env.local for development, fallback to .env for production
config({ path: ".env.local" });
config({ path: ".env" });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: env("DATABASE_URL"),
  },
});
