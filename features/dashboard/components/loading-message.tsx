export function LoadingMessage({ children }: { children: React.ReactNode }) {
  return (
    <p role="status" className="text-center text-muted-foreground">
      {children}
    </p>
  );
}
