import { TESTIMONIALS } from "@/features/call-prep/testimonials";

export function ClientTestimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-heading" className="flex flex-col gap-6">
      <h2
        id="testimonials-heading"
        className="text-center text-2xl font-semibold tracking-tight text-balance"
      >
        What clients say
      </h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {TESTIMONIALS.map((testimonial) => (
          <li
            key={testimonial.quote}
            className="rounded-xl bg-card p-5 text-card-foreground ring-1 ring-foreground/10"
          >
            <figure className="flex flex-col gap-3">
              <blockquote className="text-pretty">
                {testimonial.quote}
              </blockquote>
              <figcaption className="text-sm text-muted-foreground">
                {testimonial.name}, {testimonial.role}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
