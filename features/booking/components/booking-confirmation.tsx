import Link from "next/link";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { BookingDetails } from "@/features/booking/components/booking-details";
import { EmailPreview } from "@/features/booking/components/email-preview";
import { NextSteps } from "@/features/booking/components/next-steps";
import type { TimeSlot } from "@/features/booking/types";

type BookingConfirmationProps = {
  slot: TimeSlot;
  timeZone: string;
  onChooseAnother: () => void;
};

export function BookingConfirmation({
  slot,
  timeZone,
  onChooseAnother,
}: BookingConfirmationProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardHeader>
          <CardTitle>
            <h2 ref={headingRef} tabIndex={-1}>
              Time selected (demo)
            </h2>
          </CardTitle>
          <CardDescription>
            No meeting has been booked and no invite has been sent.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <BookingDetails slot={slot} timeZone={timeZone} />
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button
              variant="outline"
              size="lg"
              className="sm:flex-1"
              onClick={onChooseAnother}
            >
              Choose another time
            </Button>
            <Button asChild size="lg" className="sm:flex-1">
              <Link href="/welcome">See the client welcome page</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
      <NextSteps />
      <EmailPreview slot={slot} timeZone={timeZone} />
    </div>
  );
}
