import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function BackToLeads() {
  return (
    <Button asChild variant="ghost" size="lg" className="self-start">
      <Link href="/dashboard">
        <ArrowLeft aria-hidden data-icon="inline-start" />
        All leads
      </Link>
    </Button>
  );
}
