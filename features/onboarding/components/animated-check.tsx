import { motion, useReducedMotion } from "motion/react";

/** A check mark that draws itself. */
export function AnimatedCheck() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
      >
        <motion.path
          d="M5 13l4 4L19 7"
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35, delay: 0.15, ease: "easeOut" }}
        />
      </svg>
    </span>
  );
}
