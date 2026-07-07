import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // The Prisma CLI (migrate/studio/db push) needs a direct, non-pooled
    // connection to Neon. Your app's runtime uses DATABASE_URL instead
    // (see lib/prisma.ts), which can safely be Neon's pooled connection string.
    //
    // Read via process.env (not the env() helper) so commands that don't
    // touch the database — like `prisma generate` during a build — don't
    // fail just because Neon isn't configured yet.
    url: process.env.DIRECT_URL,
    // Optional — only needed if you want `prisma migrate dev` to use a
    // dedicated shadow database instead of Neon's built-in one.
    shadowDatabaseUrl: process.env.SHADOW_DATABASE_URL,
  },
});
