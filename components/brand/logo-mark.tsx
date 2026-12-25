type LogoMarkProps = {
  className?: string;
};

/** A zero ring with the sun coming up over a horizon inside it. */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" fill="none" className={className}>
      <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="3" />
      <path d="M9.5 19a6.5 6.5 0 0 1 13 0z" className="fill-primary" />
      <path
        d="M7 22h18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
