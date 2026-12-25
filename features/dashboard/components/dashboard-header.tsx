import Link from "next/link";

import { SignOutButton } from "@/features/auth/components/sign-out-button";
import { requireUser } from "@/features/auth/session";

export async function DashboardHeader() {
  const user = await requireUser();

  return (
    <div className="flex min-w-0 items-center justify-between gap-3">
      <Link
        href="/dashboard"
        className="shrink-0 rounded-md font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        Dashboard
      </Link>
      <div className="flex min-w-0 items-center gap-3">
        <p className="truncate text-sm text-muted-foreground">
          <span className="sr-only">Signed in as </span>
          {user.name}
        </p>
        <SignOutButton />
      </div>
    </div>
  );
}
