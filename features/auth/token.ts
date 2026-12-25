import { createHash, randomBytes } from "node:crypto";

const TOKEN_BYTES = 32;

export function createToken(): string {
  return randomBytes(TOKEN_BYTES).toString("base64url");
}

/** For values that are looked up by hash, so the database never holds them. */
export function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}
