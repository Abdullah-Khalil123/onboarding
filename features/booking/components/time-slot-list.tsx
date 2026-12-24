import { Button } from "@/components/ui/button";
import { formatTime } from "@/features/booking/format";
import type { TimeSlot } from "@/features/booking/types";

type TimeSlotListProps = {
  slots: TimeSlot[];
  selectedSlot?: TimeSlot;
  onSelect: (slot: TimeSlot) => void;
};

export function TimeSlotList({
  slots,
  selectedSlot,
  onSelect,
}: TimeSlotListProps) {
  if (slots.length === 0) {
    return (
      <p className="text-muted-foreground">
        No times left on this day. Choose another date.
      </p>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-2">
      {slots.map((slot) => {
        const isSelected = slot.start.getTime() === selectedSlot?.start.getTime();

        return (
          <li key={slot.start.getTime()}>
            <Button
              variant={isSelected ? "default" : "outline"}
              size="lg"
              className="w-full"
              aria-pressed={isSelected}
              onClick={() => onSelect(slot)}
            >
              {formatTime(slot.start)}
            </Button>
          </li>
        );
      })}
    </ul>
  );
}
