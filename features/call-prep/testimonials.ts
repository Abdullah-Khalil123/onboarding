export type Testimonial = {
  quote: string;
  name: string;
  /** Role and company, as the client agreed to be credited. */
  role: string;
};

/**
 * Only add real quotes that the client has agreed to publish. The section
 * stays hidden while this is empty.
 */
export const TESTIMONIALS: Testimonial[] = [];
