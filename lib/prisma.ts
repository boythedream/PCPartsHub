import { PrismaClient } from "@/lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "Please define the DATABASE_URL environment variable (your Neon connection string) in .env"
  );
}

const adapter = new PrismaPg({ connectionString });

declare global {
  var prismaGlobal: PrismaClient | undefined;
}

// Reuse the Prisma Client across hot reloads in development so we don't
// exhaust Neon's connection limit with a new pool on every file change.
export const prisma: PrismaClient =
  globalThis.prismaGlobal ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalThis.prismaGlobal = prisma;
}
