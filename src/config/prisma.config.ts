import { defineConfig } from "@prisma/config"; // Verifique se tem o '@'
import 'dotenv/config'

export default defineConfig({
  migrations: {
    path: "prisma/migrations",
  },
  schema: "./prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_URL || "postgresql://postgres:postgres@127.0.0.1:5432/rinha?connection_limit=150&pool_timeout=10",
  },
});