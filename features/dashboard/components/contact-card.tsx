import { DetailList } from "@/features/dashboard/components/detail-list";
import { SectionCard } from "@/features/dashboard/components/section-card";
import { ViewerTime } from "@/features/dashboard/components/viewer-time";
import type { LeadDetail } from "@/features/dashboard/data/get-lead";
import { STEP_LABELS } from "@/features/dashboard/labels";

const LINK_CLASS = "break-all underline underline-offset-4";

/** Encoded so an address cannot add its own subject or recipients. */
function mailtoHref(email: string): string {
  return `mailto:${encodeURIComponent(email).replace("%40", "@")}`;
}

export function ContactCard({ lead }: { lead: LeadDetail }) {
  const { email, phone, smsConsent, smsConsentAt } = lead;

  return (
    <SectionCard title="Contact">
      <DetailList
        items={[
          {
            label: "Email",
            value: (
              <a href={mailtoHref(email)} className={LINK_CLASS}>
                {email}
              </a>
            ),
          },
          {
            label: "Phone",
            value: (
              <a href={`tel:${phone}`} className={LINK_CLASS}>
                {phone}
              </a>
            ),
          },
          {
            label: "Text message consent",
            value: smsConsent ? (
              <>
                Given
                {smsConsentAt && (
                  <>
                    {" on "}
                    <ViewerTime date={smsConsentAt} />
                  </>
                )}
              </>
            ) : (
              "Not given"
            ),
          },
          {
            label: "Submitted",
            value: <ViewerTime date={lead.createdAt} />,
          },
          {
            label: "Form progress",
            value: lead.completedAt
              ? STEP_LABELS.completed
              : STEP_LABELS[lead.lastStep],
          },
        ]}
      />
    </SectionCard>
  );
}
