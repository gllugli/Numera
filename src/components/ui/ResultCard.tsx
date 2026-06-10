interface ResultCardProps {
  label: string;
  value: string;
}

export function ResultCard({ label, value }: ResultCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
      <dt className="text-sm font-medium text-slate-500">{label}</dt>
      <dd className="mt-2 break-words text-2xl font-bold text-slate-950">
        {value}
      </dd>
    </article>
  );
}
