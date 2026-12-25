import { NoteForm } from "@/features/dashboard/components/note-form";
import { SectionCard } from "@/features/dashboard/components/section-card";
import { ViewerTime } from "@/features/dashboard/components/viewer-time";
import type { LeadDetail } from "@/features/dashboard/data/get-lead";

type NotesCardProps = {
  leadId: string;
  notes: LeadDetail["notes"];
};

export function NotesCard({ leadId, notes }: NotesCardProps) {
  return (
    <SectionCard title="Team notes">
      <div className="flex flex-col gap-5">
        <NoteForm key={leadId} leadId={leadId} />
        {notes.length > 0 ? (
          <ul className="flex flex-col divide-y">
            {notes.map((note) => (
              <li key={note.id} className="flex flex-col gap-1 py-3">
                <p className="text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {note.author?.name ?? "Former team member"}
                  </span>
                  {" · "}
                  <ViewerTime date={note.createdAt} />
                </p>
                <p className="break-words whitespace-pre-wrap">{note.body}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">No notes yet.</p>
        )}
      </div>
    </SectionCard>
  );
}
