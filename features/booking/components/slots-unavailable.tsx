import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function SlotsUnavailable() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 text-center">
        <p role="status" className="text-pretty">
          We could not load the available times.
        </p>
        <Button
          size="lg"
          disabled={pending}
          onClick={() => startTransition(() => router.refresh())}
        >
          {pending ? "Loading…" : "Try again"}
        </Button>
      </CardContent>
    </Card>
  );
}
