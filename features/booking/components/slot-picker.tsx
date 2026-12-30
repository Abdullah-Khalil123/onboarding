import { isSameDay } from "date-fns";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import type { BookingError } from "@/features/booking/actions";
import { AttendanceCheck } from "@/features/booking/components/attendance-check";
import { BookingErrorMessage } from "@/features/booking/components/booking-error";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TimeSlotList } from "@/features/booking/components/time-slot-list";
import { MEETING_DURATION_LABEL } from "@/features/booking/constants";
import { formatDate } from "@/features/booking/format";
import type { TimeSlot } from "@/features/booking/types";

type SlotPickerProps = {
  /** Every open slot, earliest first. */
  slots: TimeSlot[];
  timeZone: string;
  selectedDate?: Date;
  /** May no longer be open, if the slots were refreshed since. */
  chosenSlot?: TimeSlot;
  focusOnMount: boolean;
  attending: boolean;
  pending: boolean;
  error?: BookingError;
  onAttendingChange: (attending: boolean) => void;
  onSelectDate: (date: Date | undefined) => void;
  onSelectSlot: (slot: TimeSlot) => void;
  onConfirm: (slot: TimeSlot) => void;
};

export function SlotPicker({
  slots,
  timeZone,
  selectedDate,
  chosenSlot,
  focusOnMount,
  attending,
  pending,
  error,
  onAttendingChange,
  onSelectDate,
  onSelectSlot,
  onConfirm,
}: SlotPickerProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus();
  }, [focusOnMount]);

  const openDays = new Set(slots.map((slot) => slot.start.toDateString()));
  const daySlots = selectedDate
    ? slots.filter((slot) => isSameDay(slot.start, selectedDate))
    : [];
  const selectedSlot = daySlots.find(
    (slot) => slot.start.getTime() === chosenSlot?.start.getTime(),
  );
  const firstOpen = slots.at(0)?.start;
  const lastOpen = slots.at(-1)?.start;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 ref={headingRef} tabIndex={-1}>
            Select a date and time
          </h2>
        </CardTitle>
        <CardDescription>
          {MEETING_DURATION_LABEL} · Times shown in {timeZone}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {slots.length === 0 ? (
          <p className="text-pretty text-muted-foreground">
            There are no open times right now. Please check back soon.
          </p>
        ) : (
          // Locks every control while saving, so the choice cannot change mid-request.
          <fieldset disabled={pending} className="flex min-w-0 flex-col gap-6">
            <div className="flex flex-col gap-6 sm:flex-row">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={onSelectDate}
                defaultMonth={selectedDate ?? firstOpen}
                startMonth={firstOpen}
                endMonth={lastOpen}
                disabled={(date) => !openDays.has(date.toDateString())}
                className="self-center p-0 [--cell-size:--spacing(9)] sm:self-start"
              />
              <div aria-live="polite" className="flex min-w-0 flex-1 flex-col gap-3">
                {selectedDate ? (
                  // Keyed by date so the fade replays for each new date.
                  <div
                    key={selectedDate.getTime()}
                    className="flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-1 duration-200 motion-reduce:animate-none"
                  >
                    <h3 className="font-medium">{formatDate(selectedDate)}</h3>
                    <TimeSlotList
                      slots={daySlots}
                      selectedSlot={selectedSlot}
                      onSelect={onSelectSlot}
                    />
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    Select a date to see times.
                  </p>
                )}
              </div>
            </div>
            <AttendanceCheck
              checked={attending}
              onCheckedChange={onAttendingChange}
            />
            {error && <BookingErrorMessage error={error} />}
            <Button
              size="lg"
              disabled={!selectedSlot || !attending}
              onClick={() => selectedSlot && onConfirm(selectedSlot)}
            >
              {pending ? "Saving…" : "Confirm time"}
            </Button>
          </fieldset>
        )}
      </CardContent>
    </Card>
  );
}
