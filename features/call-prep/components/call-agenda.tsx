import { AGENDA_ITEMS } from "@/features/call-prep/agenda";

export function CallAgenda() {
  return (
    <section aria-labelledby="call-agenda-heading" className="flex flex-col gap-6">
      <h2
        id="call-agenda-heading"
        className="text-center text-2xl font-semibold tracking-tight text-balance"
      >
        What we&apos;ll cover on the call
      </h2>
      <ul className="grid gap-4 sm:grid-cols-3">
        {AGENDA_ITEMS.map(({ icon: Icon, title, description }) => (
          <li
            key={title}
            className="flex flex-col gap-3 rounded-xl bg-card p-5 text-card-foreground ring-1 ring-foreground/10"
          >
            <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Icon aria-hidden className="size-5" />
            </span>
            <h3 className="font-medium">{title}</h3>
            <p className="text-sm text-pretty text-muted-foreground">
              {description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
