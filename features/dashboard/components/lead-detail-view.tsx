import { notFound } from "next/navigation";

import { AnswersCard } from "@/features/dashboard/components/answers-card";
import { BackToLeads } from "@/features/dashboard/components/back-to-leads";
import { BookingCard } from "@/features/dashboard/components/booking-card";
import { ContactCard } from "@/features/dashboard/components/contact-card";
import { NotesCard } from "@/features/dashboard/components/notes-card";
import { StatusBadge } from "@/features/dashboard/components/status-badge";
import { StatusControl } from "@/features/dashboard/components/status-control";
import { getLead } from "@/features/dashboard/data/get-lead";

export async function LeadDetailView({ id }: { id: string }) {
  const lead = await getLead(id);

  if (!lead) notFound();

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <BackToLeads />
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="min-w-0 text-2xl font-semibold tracking-tight break-words">
            {lead.fullName}
          </h1>
          <StatusBadge status={lead.status} />
        </div>
        <StatusControl key={lead.id} leadId={lead.id} status={lead.status} />
      </div>
      <div className="grid items-start gap-4 md:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          <ContactCard lead={lead} />
          <BookingCard booking={lead.booking} />
          <AnswersCard lead={lead} />
        </div>
        <NotesCard leadId={lead.id} notes={lead.notes} />
      </div>
    </div>
  );
}
