"use client";

import { Button } from "@/components/ui/button";

export default function DashboardError({ retry }: { retry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 text-center">
      <p>This page could not be loaded.</p>
      <Button size="lg" variant="outline" onClick={() => retry()}>
        Try again
      </Button>
    </div>
  );
}
