import { Search } from "lucide-react";
import Form from "next/form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  SEARCH_MAX_LENGTH,
  type ListParams,
} from "@/features/dashboard/list-params";

/** A new search keeps the status filter and starts again at the first page. */
export function LeadSearch({ q, status }: ListParams) {
  return (
    <Form action="/dashboard" role="search" className="flex gap-2">
      <Label htmlFor="lead-search" className="sr-only">
        Search by name, email or phone
      </Label>
      <Input
        // Remounts when the URL changes, so the box never shows an old search.
        key={q}
        id="lead-search"
        type="search"
        name="q"
        defaultValue={q}
        maxLength={SEARCH_MAX_LENGTH}
        placeholder="Name, email or phone"
        className="h-9 max-w-sm"
      />
      {status && <input type="hidden" name="status" value={status} />}
      <Button type="submit" size="lg">
        <Search aria-hidden data-icon="inline-start" />
        Search
      </Button>
    </Form>
  );
}
