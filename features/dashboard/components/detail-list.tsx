export type Detail = {
  label: string;
  value: React.ReactNode;
};

export function DetailList({ items }: { items: Detail[] }) {
  return (
    <dl className="flex flex-col gap-3">
      {items.map(({ label, value }) => (
        <div key={label} className="flex min-w-0 flex-col gap-0.5">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="break-words whitespace-pre-line">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
