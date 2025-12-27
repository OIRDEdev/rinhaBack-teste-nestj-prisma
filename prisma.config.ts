import { defineConfig, env } from "@prisma/config"; // Verifique se tem o '@'
import 'dotenv/config'

export default defineConfig({
  migrations: {
    path: "prisma/migrations",
  },
  schema: "./prisma/schema.prisma",
  datasource: {
    // No Docker, usamos o nome do serviço 'postgres' em vez de 'localhost'
    url: env('DATABASE_URL') || "postgresql://postgres:postgres@postgres:5432/rinha",
  },
});