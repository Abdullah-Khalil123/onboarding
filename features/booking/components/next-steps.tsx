import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MEETING_DURATION_MINUTES } from "@/features/booking/constants";

const STEPS = [
  {
    title: "Meeting invite",
    description: "You get an invite by email with a video link.",
  },
  {
    title: `${MEETING_DURATION_MINUTES}-minute call`,
    description: "We talk about your goals, current tools and priorities.",
  },
  {
    title: "Written plan",
    description: "You get the scope, timeline and next steps in writing.",
  },
];

export function NextSteps() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>What happens next</h2>
        </CardTitle>
        <CardDescription>The plan once your time is confirmed. Nothing is sent automatically yet.</CardDescription>
      </CardHeader>
      <CardContent>
        <ol>
          {STEPS.map((step, index) => (
            <li key={step.title} className="relative flex gap-3 pb-6 last:pb-0">
              {index < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-7 bottom-0 left-3.5 w-px bg-border"
                />
              )}
              <span
                aria-hidden
                className="flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-medium"
              >
                {index + 1}
              </span>
              <div className="flex flex-col gap-1 pt-1">
                <h3 className="font-medium">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
