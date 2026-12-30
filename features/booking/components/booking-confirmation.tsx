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
import { NextSteps } from "@/features/booking/components/next-steps";
import type { TimeSlot } from "@/features/booking/types";

type BookingConfirmationProps = {
  slot: TimeSlot;
  timeZone: string;
  /** False if it is saved but Google has sent no invite yet. */
  confirmed: boolean;
  meetUrl: string | null;
  onChooseAnother: () => void;
};

export function BookingConfirmation({
  slot,
  timeZone,
  confirmed,
  meetUrl,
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
              {confirmed ? "Your call is booked" : "Your time is reserved"}
            </h2>
          </CardTitle>
          <CardDescription>
            {confirmed
              ? "Google has emailed you an invite."
              : "Our team will send you the invite by email."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <BookingDetails slot={slot} timeZone={timeZone} />
          {meetUrl && (
            <a
              href={meetUrl}
              target="_blank"
              rel="noreferrer"
              className="self-start font-medium underline underline-offset-4"
            >
              Join with Google Meet
            </a>
          )}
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
    </div>
  );
}
