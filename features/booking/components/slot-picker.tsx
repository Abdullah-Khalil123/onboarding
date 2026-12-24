import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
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

const WEEKEND_DAYS = [0, 6];

type SlotPickerProps = {
  today: Date;
  timeZone: string;
  selectedDate?: Date;
  slots?: TimeSlot[];
  selectedSlot?: TimeSlot;
  focusOnMount: boolean;
  onSelectDate: (date: Date | undefined) => void;
  onSelectSlot: (slot: TimeSlot) => void;
  onConfirm: () => void;
};

export function SlotPicker({
  today,
  timeZone,
  selectedDate,
  slots,
  selectedSlot,
  focusOnMount,
  onSelectDate,
  onSelectSlot,
  onConfirm,
}: SlotPickerProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusOnMount) headingRef.current?.focus();
  }, [focusOnMount]);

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
      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-6 sm:flex-row">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={onSelectDate}
            defaultMonth={selectedDate ?? today}
            startMonth={today}
            disabled={[{ before: today }, { dayOfWeek: WEEKEND_DAYS }]}
            className="self-center p-0 [--cell-size:--spacing(9)] sm:self-start"
          />
          <div aria-live="polite" className="flex min-w-0 flex-1 flex-col gap-3">
            {selectedDate && slots ? (
              // Keyed by date so the fade replays for each new date.
              <div
                key={selectedDate.getTime()}
                className="flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-1 duration-200 motion-reduce:animate-none"
              >
                <h3 className="font-medium">{formatDate(selectedDate)}</h3>
                <TimeSlotList
                  slots={slots}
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
        <Button size="lg" disabled={!selectedSlot} onClick={onConfirm}>
          Confirm time
        </Button>
      </CardContent>
    </Card>
  );
}
