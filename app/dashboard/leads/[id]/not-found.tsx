import { BackToLeads } from "@/features/dashboard/components/back-to-leads";

export default function LeadNotFound() {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">Lead not found</h1>
      <p className="text-muted-foreground">
        It may have been removed, or the link is incomplete.
      </p>
      <BackToLeads />
    </div>
  );
}
