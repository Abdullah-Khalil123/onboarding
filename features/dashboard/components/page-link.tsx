import Link from "next/link";

import { Button } from "@/components/ui/button";

type PageLinkProps = {
  href: string;
  disabled: boolean;
  children: React.ReactNode;
};

/** A link cannot be disabled, so a disabled one is a button. */
export function PageLink({ href, disabled, children }: PageLinkProps) {
  if (disabled) {
    return (
      <Button variant="outline" size="lg" disabled>
        {children}
      </Button>
    );
  }

  return (
    <Button asChild variant="outline" size="lg">
      <Link href={href}>{children}</Link>
    </Button>
  );
}
