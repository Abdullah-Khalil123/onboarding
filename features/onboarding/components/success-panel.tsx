import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

import { SUCCESS_REDIRECT_DELAY_MS } from "../constants";
import { AnimatedCheck } from "./animated-check";

/** Shown briefly after a valid submission, then moves on to booking. */
export function SuccessPanel() {
  const router = useRouter();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
    const timer = setTimeout(
      () => router.push("/book"),
      SUCCESS_REDIRECT_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div
      role="status"
      className="flex flex-col items-center gap-3 py-10 text-center animate-in fade-in zoom-in-95 duration-300 motion-reduce:animate-none"
    >
      <AnimatedCheck />
      <h2 ref={headingRef} tabIndex={-1} className="text-lg font-medium outline-none">
        Details complete
      </h2>
      <p className="text-sm text-muted-foreground">
        Taking you to the calendar…
      </p>
    </div>
  );
}
