
import { CalendarDays } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="flex h-12 shrink-0 items-center justify-end border-b border-slate-200 bg-white px-5 md:px-8">

      <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
        <CalendarDays size={15} className="text-[#0078D4]" />
        <span>November 30 – December 4, 2026</span>
      </div>

    </header>
  );
}
