import type { Metadata } from "next";
import { Suspense } from "react";

import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto flex w-full max-w-6xl min-w-0 flex-1 flex-col gap-6 px-4 py-6 sm:py-8">
      <div className="min-h-8 border-b pb-4">
        <Suspense>
          <DashboardHeader />
        </Suspense>
      </div>
      {children}
    </main>
  );
}
