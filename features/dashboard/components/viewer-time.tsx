import { LocalDateTime } from "@/features/dashboard/components/local-date-time";
import { formatUtc, type DateStyle } from "@/features/dashboard/format";

type ViewerTimeProps = {
  date: Date;
  style?: DateStyle;
};

export function ViewerTime({ date, style = "dateTime" }: ViewerTimeProps) {
  return (
    <LocalDateTime
      iso={date.toISOString()}
      fallback={formatUtc(date, style)}
      style={style}
    />
  );
}
