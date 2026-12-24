
import type { ReactNode } from 'react';

type Props = {
  label: string;
  value: string | number;
  sub: string;
  icon: ReactNode;
};

export default function KpiCard({
  label,
  value,
  sub,
  icon
}: Props) {

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">

      <div className="flex items-center justify-between">

        <span className="text-xs font-medium text-slate-500">
          {label}
        </span>

        <span className="text-teal">
          {icon}
        </span>

      </div>

      <div className="mt-3 text-3xl font-semibold tracking-tight text-ink">
        {value}
      </div>

      <div className="mt-1 text-[11px] text-slate-500">
        {sub}
      </div>

    </div>
  );
}
