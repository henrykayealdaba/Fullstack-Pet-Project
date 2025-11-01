import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./db/drizzle/schema.ts",
  out: "./db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
