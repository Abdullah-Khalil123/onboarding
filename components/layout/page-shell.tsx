import { cn } from "@/lib/utils";

type PageShellProps = {
  title: string;
  description?: string;
  /** Use "wide" for tables and other content that needs more room. */
  width?: "default" | "wide";
  children: React.ReactNode;
};

export function PageShell({
  title,
  description,
  width = "default",
  children,
}: PageShellProps) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:py-16">
      <div
        className={cn(
          "flex w-full flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 motion-reduce:animate-none",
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
    </main>
  );
}
