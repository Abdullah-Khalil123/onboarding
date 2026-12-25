// No "server-only" here: scripts/create-user.ts imports this outside Next.
import {
  randomBytes,
  scrypt,
  timingSafeEqual,
  type ScryptOptions,
} from "node:crypto";

type Cost = { N: number; r: number; p: number };

/** OWASP Password Storage Cheat Sheet: N = 2^17, r = 8, p = 1. */
const COST: Cost = { N: 2 ** 17, r: 8, p: 1 };
const SALT_BYTES = 16;
const KEY_BYTES = 32;

function derive(
  password: string,
  salt: Buffer,
  keyLength: number,
  { N, r, p }: Cost,
): Promise<Buffer> {
  // Node's default limit (32 MiB) is below the 128 MiB these settings need.
  const options: ScryptOptions = { N, r, p, maxmem: 256 * N * r };

  return new Promise((resolve, reject) => {
    scrypt(password.normalize("NFKC"), salt, keyLength, options, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });
}

/** Stored as `scrypt$N$r$p$salt$key`, so the cost can be raised later. */
function encode({ N, r, p }: Cost, salt: Buffer, key: Buffer): string {
  const encoded = [salt, key].map((bytes) => bytes.toString("base64url"));

  return ["scrypt", N, r, p, ...encoded].join("$");
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(SALT_BYTES);

  return encode(COST, salt, await derive(password, salt, KEY_BYTES, COST));
}

export async function verifyPassword(
  password: string,
  stored: string,
): Promise<boolean> {
  const [scheme, N, r, p, salt, key] = stored.split("$");
  if (scheme !== "scrypt" || !salt || !key) return false;

  const expected = Buffer.from(key, "base64url");
  const cost: Cost = { N: Number(N), r: Number(r), p: Number(p) };
  const actual = await derive(
    password,
    Buffer.from(salt, "base64url"),
    expected.length,
    cost,
  );

  return timingSafeEqual(actual, expected);
}

/**
 * Matches no password, but costs as much to check as a real hash. Used for
 * unknown emails, so response time does not reveal which accounts exist.
 */
export const UNKNOWN_USER_HASH = encode(
  COST,
  randomBytes(SALT_BYTES),
  randomBytes(KEY_BYTES),
);
