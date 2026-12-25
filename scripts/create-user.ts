/**
 * Adds a team account, or resets the password of an existing one.
 * Passwords are only ever typed: never pass one as an argument or print it.
 */
import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";

import { hashPassword } from "@/features/auth/password";
import {
  emailSchema,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  nameSchema,
  newPasswordSchema,
} from "@/features/auth/schema";
import { sha256 } from "@/features/auth/token";
import { PrismaClient } from "@/lib/generated/prisma/client";

import {
  InputEndedError,
  openTerminal,
  type Terminal,
} from "./terminal";

/** A problem to show as it is. Its message must not contain personal data. */
class InputError extends Error {}

// Not `getDb()` from lib/db, which only loads inside Next.
function createClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new InputError("DATABASE_URL is not set.");

  return new PrismaClient({
    adapter: new PrismaPg({
      connectionString,
      options: "-c TimeZone=UTC",
      connectionTimeoutMillis: 5000,
    }),
  });
}

async function askPassword(terminal: Terminal): Promise<string> {
  const password = await terminal.askHidden(
    `Password (at least ${MIN_PASSWORD_LENGTH} characters): `,
  );
  if (!newPasswordSchema.safeParse(password).success) {
    throw new InputError(
      `The password must be ${MIN_PASSWORD_LENGTH} to ${MAX_PASSWORD_LENGTH} characters.`,
    );
  }
  if ((await terminal.askHidden("Password again: ")) !== password) {
    throw new InputError("The passwords do not match.");
  }

  return password;
}

async function run(terminal: Terminal, db: PrismaClient): Promise<string> {
  const email = emailSchema.safeParse(await terminal.ask("Email: "));
  if (!email.success) throw new InputError("That is not a valid email.");

  const user = await db.user.findUnique({
    where: { email: email.data },
    select: { id: true },
  });

  if (!user) {
    const name = nameSchema.safeParse(await terminal.ask("Name: "));
    if (!name.success) {
      throw new InputError("Enter a name of up to 100 characters.");
    }

    const passwordHash = await hashPassword(await askPassword(terminal));
    await db.user.create({
      data: { email: email.data, name: name.data, passwordHash },
    });

    return "Account created.";
  }

  const answer = await terminal.ask(
    "An account with this email exists. Reset its password? (y/N): ",
  );
  if (answer.trim().toLowerCase() !== "y") return "Nothing changed.";

  const passwordHash = await hashPassword(await askPassword(terminal));
  await db.$transaction([
    db.user.update({ where: { id: user.id }, data: { passwordHash } }),
    db.session.deleteMany({ where: { userId: user.id } }),
    db.loginThrottle.deleteMany({ where: { emailHash: sha256(email.data) } }),
  ]);

  return "Password reset. Existing sessions were signed out.";
}

async function main(): Promise<void> {
  config({ quiet: true });

  const terminal = openTerminal();
  let db: PrismaClient | undefined;

  try {
    db = createClient();
    console.log(await run(terminal, db));
  } catch (error) {
    // Database errors can quote the data or the connection string.
    const isExpected =
      error instanceof InputError || error instanceof InputEndedError;
    console.error(
      isExpected
        ? error.message
        : "Failed. Check that the database is running and migrated (yarn db:deploy).",
    );
    process.exitCode = 1;
  } finally {
    terminal.close();
    await db?.$disconnect();
  }
}

void main();
