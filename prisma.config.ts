// Configuração do Prisma 7 — a connection string agora é informada via adapter
// (não mais em `datasource.url` no schema). Usado pela CLI (migrate, studio).
// Veja https://pris.ly/d/config-datasource

import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
