# ZeroDawn onboarding

Contact details and a few questions (`/`), then a booking request (`/book`). The team signs in at `/login` to reach the dashboard (`/dashboard`). Next.js, Prisma and Postgres.

## Setup

1. Install PostgreSQL 17 and create a role and a database, once. In `psql` as the `postgres` superuser (`psql -U postgres -h localhost -p 5432`):

   ```sql
   CREATE ROLE your_user LOGIN CREATEDB;
   \password your_user
   CREATE DATABASE your_database OWNER your_user;
   ```

   `CREATEDB` is only needed by `yarn db:migrate`, which uses a temporary second database. Leave it out in production.

2. Copy `.env.example` to `.env` and set `DATABASE_URL` to match.
3. `yarn install` (on Node older than 22.18, add `--ignore-engines`). This also generates the Prisma client.
4. `yarn db:deploy` applies the migrations.
5. `yarn user:create` adds your first team account.
6. `yarn dev`, then open [http://localhost:3000](http://localhost:3000).

## Team accounts

There is no sign-up page. `yarn user:create` adds an account, or resets the password of an existing one (which signs that person out everywhere). Run it in PowerShell or Command Prompt: some terminals, such as Git Bash, cannot hide the password as you type.

Sign-ins last 7 days. After 5 failed attempts for one email, further attempts are refused until 15 minutes after the first.

## Database

| Command            | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `yarn db:migrate`  | Create and apply a migration after a schema change  |
| `yarn db:deploy`   | Apply committed migrations                          |
| `yarn db:generate` | Regenerate the Prisma client                        |
| `yarn db:studio`   | Browse the data                                     |

The schema is in `prisma/schema.prisma`. Open tasks are in `TODO.md`.

## Google Calendar

Bookings go into the business's own calendar, through one stored sign-in. Visitors never sign in to Google. Do this once, in [Google Cloud](https://console.cloud.google.com):

1. Create a project and enable the **Google Calendar API**.
2. Under **Google Auth Platform**, set up the app with the **External** audience, then publish it to **production**. While it is in **Testing**, sign-ins expire after 7 days.
3. Under **Data Access**, add the two scopes `https://www.googleapis.com/auth/calendar.freebusy` and `https://www.googleapis.com/auth/calendar.events.owned`.
4. Under **Clients**, create an OAuth client of type **Desktop app**.
5. In `.env`, set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` and `GOOGLE_CALENDAR_ID` (in Google Calendar, under the calendar's settings, **Integrate calendar**). The signed-in account must own this calendar.
6. Run `yarn calendar:connect`, open the address it prints and sign in. Google may warn that it has not verified the app: continue through **Advanced**. The command saves `GOOGLE_REFRESH_TOKEN` in `.env`.
7. Restart `yarn dev`. Add the same `GOOGLE_*` variables to the admin app's `.env` and to the hosting environment.

If Google stops accepting the sign-in (for example if access was removed, or it went unused for six months), run `yarn calendar:connect` again.

Working days, hours, time zone, buffer, minimum notice and how far ahead clients can book are set in `features/booking/rules.ts`.

`yarn test` runs the tests and `yarn typecheck` checks the types.
