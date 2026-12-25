import "server-only";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "@/lib/generated/prisma/client";

const CONNECTION_TIMEOUT_MS = 5000;

// Kept on globalThis so dev hot reloads reuse one connection pool.
const globalForDb = globalThis as typeof globalThis & { db?: PrismaClient };

function createClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) throw new Error("DATABASE_URL is not set.");

  return new PrismaClient({
    adapter: new PrismaPg({
      connectionString,
      // The adapter sends and reads times as UTC without saying so, so a session
      // in any other time zone would store them shifted.
      options: "-c TimeZone=UTC",
      // The driver's default is to wait forever.
      connectionTimeoutMillis: CONNECTION_TIMEOUT_MS,
    }),
  });
}

/** Created on first use, so building the app does not need a database. */
export function getDb(): PrismaClient {
  globalForDb.db ??= createClient();

  return globalForDb.db;
}
