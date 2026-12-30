"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import { StepIndicator } from "@/components/layout/step-indicator";
import { requestBooking, type BookingError } from "@/features/booking/actions";
import { AnimatedView } from "@/features/booking/components/animated-view";
import { BookingConfirmation } from "@/features/booking/components/booking-confirmation";
import { BookingLoading } from "@/features/booking/components/booking-loading";
import { SlotPicker } from "@/features/booking/components/slot-picker";
import { SlotsUnavailable } from "@/features/booking/components/slots-unavailable";
import type { TimeSlot } from "@/features/booking/types";
import { useBrowserTimeZone } from "@/features/booking/use-browser-time-zone";

type Booked = {
  slot: TimeSlot;
  confirmed: boolean;
  meetUrl: string | null;
};

type BookingSchedulerProps = {
  /** Null if they could not be loaded. */
  slots: TimeSlot[] | null;
};

export function BookingScheduler({ slots }: BookingSchedulerProps) {
  const router = useRouter();
  const timeZone = useBrowserTimeZone();
  const [date, setDate] = useState<Date>();
  const [slot, setSlot] = useState<TimeSlot>();
  const [booked, setBooked] = useState<Booked>();
  const [repicking, setRepicking] = useState(false);
  const [attending, setAttending] = useState(false);
  const [error, setError] = useState<BookingError>();
  const [pending, startTransition] = useTransition();

  // Days are grouped by the visitor's own calendar, so wait for the browser.
  if (!timeZone) return <BookingLoading />;

  function confirm(chosen: TimeSlot, zone: string) {
    setError(undefined);
    startTransition(async () => {
      try {
        const result = await requestBooking({
          start: chosen.start.toISOString(),
          timeZone: zone,
          attending: true,
        });

        if (result.ok) {
          const { confirmed, meetUrl } = result;
          setBooked({ slot: chosen, confirmed, meetUrl });
          return;
        }

        setError(result.error);

        if (result.error === "taken") {
          setSlot(undefined);
          router.refresh();
        }
      } catch {
        // The request itself failed, for example because the connection dropped.
        setError("failed");
      }
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <StepIndicator current={booked ? "done" : "time"} />
      <AnimatedView viewKey={booked ? "confirmation" : "picker"}>
        {booked ? (
          <BookingConfirmation
            {...booked}
            timeZone={timeZone}
            onChooseAnother={() => {
              setBooked(undefined);
              setSlot(undefined);
              setRepicking(true);
              // The booking just made has changed which times are open.
              router.refresh();
            }}
          />
        ) : slots ? (
          <SlotPicker
            slots={slots}
            timeZone={timeZone}
            selectedDate={date}
            chosenSlot={slot}
            focusOnMount={repicking}
            attending={attending}
            pending={pending}
            error={error}
            onAttendingChange={setAttending}
            onSelectDate={(next) => {
              setError(undefined);
              setSlot(undefined);
              setDate(next);
            }}
            onSelectSlot={(next) => {
              setError(undefined);
              setSlot(next);
            }}
            onConfirm={(chosen) => confirm(chosen, timeZone)}
          />
        ) : (
          <SlotsUnavailable />
        )}
      </AnimatedView>
    </div>
  );
}
