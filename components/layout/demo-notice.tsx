/** Marks sample content. Remove each use once the real feature is connected. */
export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-center text-sm text-pretty text-muted-foreground">
      {children}
    </p>
  );
}
