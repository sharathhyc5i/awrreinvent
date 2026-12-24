
import {
  ExternalLink,
  BookOpen
} from 'lucide-react';

import type { Announcement } from '../types';

export default function AnnouncementSources({
  items,
  heading = 'Sources / Read More'
}: {
  items: Announcement[];
  heading?: string;
}) {

  const linked = items.filter(a => Boolean(a.sourceUrl));

  if (!linked.length) return null;

  return (
    <section className="rounded-xl border border-[#d7e8f7] bg-white p-5 shadow-sm">

      <div className="mb-3 flex items-center gap-2">

        <BookOpen
          size={16}
          className="text-[#0078D4]"
        />

        <h2 className="font-semibold text-[#004578]">
          {heading}
        </h2>

        <span className="ml-auto text-[10px] text-slate-400">
          {linked.length} linked records
        </span>

      </div>

      <div className="grid gap-2 md:grid-cols-2">

        {linked.map(a => (

          <div
            key={a.id}
            className="flex min-w-0 items-start justify-between gap-3 rounded-lg bg-[#F5F8FC] px-3 py-2.5"
          >

            <div className="min-w-0">

              <div className="truncate text-xs font-semibold text-slate-700">
                {a.title}
              </div>

              <div className="mt-0.5 text-[10px] text-slate-500">
                {a.sourceLabel || 'Announcement source'}
                {' · '}
                Day {a.day}
              </div>

            </div>

            <a
              href={a.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Read source for ${a.title}`}
              className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-[#0078D4] hover:text-[#004578] hover:underline"
            >
              Read more
              <ExternalLink size={11} />
            </a>

          </div>

        ))}

      </div>

      <p className="mt-3 text-[10px] text-slate-400">
        Links are retained from the announcement dataset. Where a
        record currently points to the shared event briefing, the
        link opens that briefing rather than an unverified
        product-specific page.
      </p>

    </section>
  );
}
