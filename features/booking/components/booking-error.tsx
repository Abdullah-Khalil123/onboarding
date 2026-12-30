import Link from "next/link";
import { useEffect, useRef } from "react";

import type { BookingError } from "@/features/booking/actions";

const MESSAGES: Record<Exclude<BookingError, "no-lead">, string> = {
  invalid:
    "That time has passed or is not available. Choose another time and try again.",
  failed: "We could not save your request. Please try again.",
  taken: "That time was just taken. Choose another one.",
};

export function BookingErrorMessage({ error }: { error: BookingError }) {
  const ref = useRef<HTMLParagraphElement>(null);

  // Saving disables the controls, which drops keyboard focus. Bring it back here.
  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <p
      ref={ref}
      tabIndex={-1}
      role="alert"
      className="text-sm text-pretty text-destructive"
    >
      {error === "no-lead" ? (
        <>
          Before choosing a time, please{" "}
          <Link href="/" className="font-medium underline underline-offset-4">
            enter your details
          </Link>
          .
        </>
      ) : (
        MESSAGES[error]
      )}
    </p>
  );
}
