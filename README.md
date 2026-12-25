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
