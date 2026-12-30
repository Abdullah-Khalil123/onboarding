/**
 * Signs in to the business's Google Calendar once and saves the refresh token in
 * .env. The token, client secret and sign-in code are never printed.
 */
import { createHash, randomBytes } from "node:crypto";
import { readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { resolve } from "node:path";

import { config } from "dotenv";
import { z } from "zod";

import { setEnvVariable } from "./env-file";

// lib/google-calendar.ts only loads inside Next, so the URLs are repeated here.
const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const FREE_BUSY_URL = "https://www.googleapis.com/calendar/v3/freeBusy";
const SCOPES = [
  "https://www.googleapis.com/auth/calendar.freebusy",
  "https://www.googleapis.com/auth/calendar.events.owned",
];
const REQUEST_TIMEOUT_MS = 10_000;
const SIGN_IN_TIMEOUT_MS = 5 * 60_000;

/** A problem to show as it is. Its message must not contain secrets. */
class SetupError extends Error {}

const envSchema = z.object({
  GOOGLE_CLIENT_ID: z.string().min(1),
  GOOGLE_CLIENT_SECRET: z.string().min(1),
  GOOGLE_CALENDAR_ID: z.string().min(1),
});

type Env = z.infer<typeof envSchema>;

const tokenSchema = z.object({
  access_token: z.string().min(1),
  // Checked for line breaks because it is written into .env.
  refresh_token: z.string().regex(/^[^\s#'"`]+$/).optional(),
  scope: z.string(),
});

/** Google's short error code, such as `invalid_client`. Safe to print. */
const tokenErrorSchema = z.object({ error: z.string().regex(/^[a-z_]+$/) });

const freeBusySchema = z.object({
  calendars: z.record(
    z.string(),
    z.object({ errors: z.array(z.unknown()).optional() }),
  ),
});

function readEnv(): Env {
  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const names = result.error.issues.map((issue) => issue.path.join("."));
    throw new SetupError(`Set these in .env first: ${names.join(", ")}.`);
  }

  return result.data;
}

function randomToken(): string {
  return randomBytes(32).toString("base64url");
}

function authUrl(
  env: Env,
  redirectUri: string,
  state: string,
  verifier: string,
): string {
  const query = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: SCOPES.join(" "),
    access_type: "offline",
    // Without this, Google sends no refresh token to an app already allowed.
    prompt: "consent",
    state,
    code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    code_challenge_method: "S256",
  });

  return `${AUTH_URL}?${query}`;
}

async function listen(server: Server): Promise<string> {
  await new Promise<void>((done, fail) => {
    server.once("error", fail);
    server.listen(0, "127.0.0.1", done);
  });
  const { port } = server.address() as AddressInfo;

  return `http://127.0.0.1:${port}`;
}

/** Resolves with the sign-in code once Google sends the browser back. */
function waitForCode(server: Server, state: string): Promise<string> {
  return new Promise((done, fail) => {
    const timer = setTimeout(
      () => fail(new SetupError("Timed out waiting for the sign-in.")),
      SIGN_IN_TIMEOUT_MS,
    );

    server.on("request", (request, response) => {
      const url = new URL(request.url ?? "/", "http://127.0.0.1");
      const code = url.searchParams.get("code");
      const error = url.searchParams.get("error");

      // Anything without our state (/favicon.ico, another program) is ignored,
      // so it cannot end or hijack the sign-in.
      if (
        url.pathname !== "/" ||
        url.searchParams.get("state") !== state ||
        (!code && !error)
      ) {
        response.writeHead(404, { Connection: "close" }).end();
        return;
      }

      clearTimeout(timer);
      response.writeHead(200, {
        "Content-Type": "text/plain; charset=utf-8",
        Connection: "close",
      });
      response.end("You can close this tab and return to the terminal.", () => {
        if (code && !error) {
          done(code);
          return;
        }

        fail(
          new SetupError(
            error === "access_denied"
              ? "Access was not allowed. Nothing was saved."
              : "Google reported a sign-in error. Nothing was saved.",
          ),
        );
      });
    });
  });
}

async function signIn(env: Env) {
  const state = randomToken();
  const verifier = randomToken();
  const server = createServer();

  try {
    const redirectUri = await listen(server);
    const code = waitForCode(server, state);
    console.log(
      "Open this address in a browser on this computer, and sign in with the account that owns the calendar:\n",
    );
    console.log(`${authUrl(env, redirectUri, state, verifier)}\n`);

    return { code: await code, redirectUri, verifier };
  } finally {
    server.close();
    server.closeAllConnections();
  }
}

async function send(url: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(url, {
      ...init,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new SetupError("Google could not be reached. Nothing was saved.");
  }
}

async function exchangeCode(
  env: Env,
  signedIn: Awaited<ReturnType<typeof signIn>>,
) {
  const response = await send(TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "authorization_code",
      client_id: env.GOOGLE_CLIENT_ID,
      client_secret: env.GOOGLE_CLIENT_SECRET,
      code: signedIn.code,
      code_verifier: signedIn.verifier,
      redirect_uri: signedIn.redirectUri,
    }),
  });

  if (!response.ok) {
    const body = tokenErrorSchema.safeParse(
      await response.json().catch(() => null),
    );
    const reason = body.success ? body.data.error : `status ${response.status}`;
    throw new SetupError(
      `Google refused the sign-in (${reason}). Check GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.`,
    );
  }

  const token = tokenSchema.parse(await response.json());
  const granted = token.scope.split(" ");

  // Google lets people untick individual permissions.
  if (!SCOPES.every((scope) => granted.includes(scope))) {
    throw new SetupError(
      "Both calendar permissions are needed. Run this again and leave both ticked.",
    );
  }
  if (!token.refresh_token) {
    throw new SetupError("Google sent no refresh token. Run this again.");
  }

  return {
    accessToken: token.access_token,
    refreshToken: token.refresh_token,
  };
}

async function checkCalendar(env: Env, accessToken: string): Promise<void> {
  const ids = [env.GOOGLE_CALENDAR_ID, "primary"];
  const now = Date.now();
  const response = await send(FREE_BUSY_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      timeMin: new Date(now).toISOString(),
      timeMax: new Date(now + 24 * 60 * 60_000).toISOString(),
      items: ids.map((id) => ({ id })),
    }),
  });

  if (!response.ok) {
    throw new SetupError(
      `Reading the calendar failed (status ${response.status}). Check that the Google Calendar API is enabled. Nothing was saved.`,
    );
  }

  const { calendars } = freeBusySchema.parse(await response.json());
  // Google reports a calendar it cannot show inside a successful response.
  const isVisible = ids.every(
    (id) => calendars[id] && !calendars[id].errors?.length,
  );

  if (!isVisible) {
    throw new SetupError(
      "The calendar in GOOGLE_CALENDAR_ID is not visible to this account. Sign in with the account that owns it. Nothing was saved.",
    );
  }
}

async function saveRefreshToken(refreshToken: string): Promise<void> {
  const path = resolve(".env");
  // The name is covered by `.env*` in .gitignore if it is ever left behind.
  const temporary = `${path}.${randomBytes(6).toString("hex")}.tmp`;

  try {
    // latin1 maps every byte to one character and back, so nothing else changes.
    const text = await readFile(path, "latin1");
    const { mode } = await stat(path);
    const updated = setEnvVariable(text, "GOOGLE_REFRESH_TOKEN", refreshToken);

    await writeFile(temporary, updated, { encoding: "latin1", flag: "wx", mode });
    await rename(temporary, path);
  } catch {
    await rm(temporary, { force: true });
    throw new SetupError(
      "Could not update .env. Check that it exists and is writable, then run this again.",
    );
  }
}

async function main(): Promise<void> {
  config({ quiet: true });

  try {
    const env = readEnv();
    const { accessToken, refreshToken } = await exchangeCode(
      env,
      await signIn(env),
    );
    await checkCalendar(env, accessToken);
    await saveRefreshToken(refreshToken);

    console.log(
      "Calendar connected. GOOGLE_REFRESH_TOKEN is saved in .env.\n" +
        "Restart the dev server, and add the same variable to the admin app's .env and to the hosting environment.",
    );
  } catch (error) {
    // Other errors can quote a response from Google.
    console.error(
      error instanceof SetupError
        ? error.message
        : "Failed to connect the calendar. Nothing was saved.",
    );
    process.exitCode = 1;
  }
}

void main();
