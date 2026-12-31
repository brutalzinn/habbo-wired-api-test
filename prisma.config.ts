import { defineConfig } from 'prisma/config'

// carrega o .env nativamente (sem dotenv), igual ao index.js
try {
  process.loadEnvFile()
} catch {
  // sem .env: usa apenas variáveis do ambiente
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'node prisma/seed.js',
  },
  datasource: {
    url: process.env.DATABASE_URL ?? 'file:./dev.db',
  },
})
