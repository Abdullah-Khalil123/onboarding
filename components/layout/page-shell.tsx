import { cn } from "@/lib/utils";

type PageShellProps = {
  title: string;
  description?: string;
  /** Use "wide" for tables and other content that needs more room. */
  width?: "default" | "wide";
  children: React.ReactNode;
  /** Extra sections under the main column, with more room than it has. */
  below?: React.ReactNode;
};

const ENTRANCE =
  "animate-in fade-in slide-in-from-bottom-4 duration-500 motion-reduce:animate-none";

export function PageShell({
  title,
  description,
  width = "default",
  children,
  below,
}: PageShellProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:py-16">
      <div
        className={cn(
          "flex w-full flex-col gap-8",
          ENTRANCE,
          width === "wide" ? "max-w-5xl" : "max-w-lg",
        )}
      >
        <header className="flex flex-col gap-2 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">
            {title}
          </h1>
          {description && (
            <p className="text-pretty text-muted-foreground">{description}</p>
          )}
        </header>
        {children}
      </div>
      {below && (
        <div
          className={cn(
            "mt-16 flex w-full max-w-4xl flex-col gap-16 sm:mt-24",
            ENTRANCE,
          )}
        >
          {below}
        </div>
      )}
    </main>
  );
}
