export function MetricCard({ label, value, trend }: { label: string; value: string; trend: string }) {
  const positive = trend.startsWith("+");

  return (
    <article className="rounded-lg border bg-card p-4">
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <p className="text-2xl font-semibold">{value}</p>
        <span className={positive ? "text-sm font-medium text-emerald-700" : "text-sm font-medium text-sky-700"}>
          {trend}
        </span>
      </div>
    </article>
  );
}
