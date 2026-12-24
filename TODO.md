# TODO

## Folder architecture

```
app/            Routing only (pages, layout, global styles). Pages just compose features.
components/
  ui/           shadcn primitives. No business logic. Add with `yarn shadcn add <name>`.
  layout/       Page shell, step indicator and demo notice shared by the pages.
features/
  onboarding/   schema.ts, constants.ts, actions.ts. New form logic goes here.
    components/ Onboarding form and its fields.
    hooks/      Form part navigation and submit state.
  booking/      Booking logic and data.
    components/ Booking UI.
  welcome/      Client setup checklist (`/welcome`).
  leads/        Team view of leads (`/leads`), currently sample data.
lib/            Generic helpers only.
public/         Static files.
```

Theme colours are CSS variables in `app/globals.css`.

## Next steps

- [ ] Update Node to 22.18+ (then plain `yarn install` should work; until then use `--ignore-engines`)
- [ ] Decide where submissions go and connect them (currently not saved or sent; see the TODO in `features/onboarding/actions.ts`)
- [ ] Add a login to `/leads` before it shows real data, then replace `features/leads/sample-leads.ts`
- [ ] Save checklist progress on `/welcome` per client (ticks are lost on reload)
- [ ] Replace the email preview with real confirmation emails
- [ ] Add spam protection before launch
- [ ] Add company name, logo and colours
- [ ] Resolve ESLint 10 plugin compatibility, only if lint actually fails
- [ ] Decide whether to keep `experimental.agentFeedback` in `next.config.ts`

## Booking calendar (custom, Google Calendar)

`/book` currently shows a demo with sample times. Connecting Google Calendar must replace `features/booking/sample-availability.ts` and remove the demo notice.

Decided:

- Meetings are 30 minutes
- The calendar belongs to a Google Workspace account

To do:

- [ ] Decide the remaining booking rules: whose calendar, working days and hours, time zone, buffer between meetings, minimum notice, how far ahead clients can book
- [ ] Create a Google Cloud project, enable the Google Calendar API, and create the OAuth app as "Internal" in the company's Google Workspace (this avoids the 7-day refresh token expiry of "External" apps in "Testing"). Create OAuth credentials for the account that owns the calendar. Keep secrets in `.env.local`, never in the repo
- [ ] Build the date and time-slot picker with shadcn components in `features/booking/components/`
- [ ] Server side in `features/booking/`: read busy times with the free/busy API and calculate open slots
- [ ] On booking: re-check that the slot is still free, create the event with a Google Meet link, and have Google email the client an invite
- [ ] Handle time zones (show the client's own), double bookings and Google API errors
- [ ] Pass the client's details from the form to the booking step without putting personal data in the URL (ties in with deciding where submissions go)
- [ ] Optional: branded confirmation emails
