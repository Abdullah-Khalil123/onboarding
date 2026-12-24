"use client";

import { useState } from "react";

import { StepIndicator } from "@/components/layout/step-indicator";
import { AnimatedView } from "@/features/booking/components/animated-view";
import { BookingConfirmation } from "@/features/booking/components/booking-confirmation";
import { SlotPicker } from "@/features/booking/components/slot-picker";
import { getAvailableSlots } from "@/features/booking/sample-availability";
import type { TimeSlot } from "@/features/booking/types";
import { useBrowserClock } from "@/features/booking/use-browser-clock";

type Selection = {
  date: Date;
  slots: TimeSlot[];
  slot?: TimeSlot;
};

type View = "picking" | "confirmed" | "repicking";

export function BookingScheduler() {
  const clock = useBrowserClock();
  const [selection, setSelection] = useState<Selection>();
  const [view, setView] = useState<View>("picking");

  if (!clock) {
    return (
      <div className="flex flex-col gap-6">
        <StepIndicator current="time" />
        <p role="status" className="text-center text-sm text-muted-foreground">
          Loading available times…
        </p>
      </div>
    );
  }

  const confirmedSlot = view === "confirmed" ? selection?.slot : undefined;

  return (
    <div className="flex flex-col gap-6">
      <StepIndicator current={confirmedSlot ? "confirmed" : "time"} />
      <AnimatedView viewKey={confirmedSlot ? "confirmation" : "picker"}>
        {confirmedSlot ? (
          <BookingConfirmation
            slot={confirmedSlot}
            timeZone={clock.timeZone}
            onChooseAnother={() => {
              if (!selection) return;
              // Refresh the slots: some may have passed while confirming.
              setSelection({
                date: selection.date,
                slots: getAvailableSlots(selection.date),
              });
              setView("repicking");
            }}
          />
        ) : (
          <SlotPicker
            today={clock.today}
            timeZone={clock.timeZone}
            selectedDate={selection?.date}
            slots={selection?.slots}
            selectedSlot={selection?.slot}
            focusOnMount={view === "repicking"}
            onSelectDate={(date) =>
              setSelection(date && { date, slots: getAvailableSlots(date) })
            }
            onSelectSlot={(slot) =>
              setSelection((current) => current && { ...current, slot })
            }
            onConfirm={() => setView("confirmed")}
          />
        )}
      </AnimatedView>
    </div>
  );
}
