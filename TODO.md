# TODO

## Folder architecture

```
app/            Routing only (pages, layout, global styles). Pages just compose features.
components/
  ui/           shadcn primitives. No business logic. Add with `yarn shadcn add <name>`.
  brand/        Company name, description and logo.
  layout/       Header, footer, page shell, step indicator and demo notice.
features/
  onboarding/   Contact details and questions: schema, options, server actions.
    components/ Step UI and fields.
    hooks/      Step navigation and saving.
  booking/      Booking schema, server action, repository and sample availability.
    components/ Booking UI.
  call-prep/    Agenda and testimonials shown on `/book`.
  welcome/      Client setup checklist (`/welcome`).
  leads/        Lead repository, lead list and statuses.
  auth/         Team sign-in: passwords, sessions, attempt limit, sign-in and sign-out UI.
  dashboard/    Team dashboard (`/dashboard`).
lib/            Database client, lead cookie and generic helpers.
  generated/    Prisma client (generated, not committed).
prisma/         Database schema and migrations.
scripts/        Command-line tools (`yarn user:create`).
public/         Static files.
```

Theme colours are CSS variables in `app/globals.css`.

## Next steps

- [ ] Update Node to 22.18+ (then plain `yarn install` should work; until then use `--ignore-engines`)
- [x] Save leads and booking requests in Postgres (Prisma)
- [ ] Choose a hosted database for production (run `yarn db:deploy` against it)
- [ ] Write a privacy policy and terms before collecting real data, and link them next to the consent box
- [x] Build the team dashboard (login, lead list and search, statuses, notes, bookings) to replace the sample `/leads`
- [ ] Add real testimonials in `features/call-prep/`
- [ ] Save checklist progress on `/welcome` per client (ticks are lost on reload)
- [ ] Replace the email preview with real confirmation emails
- [ ] Add spam protection before launch
- [ ] Later: roles and permissions for team accounts (today every account can see everything)
- [x] Add company name, logo and colours (placeholders until the real brand is confirmed)
- [ ] Resolve ESLint 10 plugin compatibility, only if lint actually fails
- [ ] Decide whether to keep `experimental.agentFeedback` in `next.config.ts`

## Booking calendar (custom, Google Calendar)

`/book` offers open times from the business's Google Calendar. Booking one creates an event with a Google Meet link, and Google emails the client the invite. Setup is in `README.md`.

Decided:

- Meetings are 30 minutes
- The calendar belongs to a personal Google account, reached through an "External" OAuth app published to production (which avoids the 7-day refresh token expiry of apps in "Testing")

To do:

- [x] Decide the remaining booking rules: working days and hours, time zone, buffer between meetings, minimum notice, how far ahead clients can book (`features/booking/rules.ts`)
- [ ] Create a Google Cloud project, enable the Google Calendar API, publish the OAuth app and run `yarn calendar:connect` with the account that owns the calendar. Keep secrets in `.env`, never in the repo
- [x] Build the date and time-slot picker with shadcn components in `features/booking/components/`
- [x] Server side in `features/booking/`: read busy times with the free/busy API and calculate open slots
- [x] On booking: re-check that the slot is still free, create the event with a Google Meet link, and have Google email the client an invite
- [x] Handle time zones (show the client's own), double bookings and Google API errors
- [x] Pass the client's details from the form to the booking step without putting personal data in the URL (a token in an httpOnly cookie)
- [ ] Add spam protection to booking before launch
- [ ] Optional: branded confirmation emails
