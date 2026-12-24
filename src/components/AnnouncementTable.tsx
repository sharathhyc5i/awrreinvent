
import { useMemo, useState } from 'react';

import {
  ExternalLink,
  Search,
  Filter
} from 'lucide-react';

import type { Announcement } from '../types';

export default function AnnouncementTable({
  items,
  heading
}: {
  items: Announcement[];
  heading: string;
}) {

  const [q, setQ] = useState('');

  const [cat, setCat] =
    useState('All categories');

  const cats = [
    'All categories',
    ...Array.from(
      new Set(items.map(x => x.category))
    ).sort()
  ];

  const filtered = useMemo(
    () =>
      items.filter(x =>
        (cat === 'All categories' || x.category === cat) &&
        `${x.title} ${x.description} ${x.category}`
          .toLowerCase()
          .includes(q.toLowerCase())
      ),
    [items, q, cat]
  );

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">

        <div>

          <h3 className="font-semibold text-ink">
            {heading}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {filtered.length} of {items.length} announcements
          </p>

        </div>

        <div className="flex flex-wrap gap-2">

          <label className="relative">

            <Search
              size={14}
              className="absolute left-3 top-2.5 text-slate-400"
            />

            <input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search announcements"
              className="w-48 rounded-lg border border-slate-200 py-2 pl-8 pr-3 text-xs outline-none focus:border-brand"
            />

          </label>

          <label className="flex items-center gap-2 rounded-lg border border-slate-200 px-2">

            <Filter
              size={13}
              className="text-slate-400"
            />

            <select
              value={cat}
              onChange={e => setCat(e.target.value)}
              className="bg-transparent py-2 text-xs outline-none"
            >

              {cats.map(c => (
                <option key={c}>
                  {c}
                </option>
              ))}

            </select>

          </label>

        </div>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-[#F5F8FC] text-[10px] uppercase tracking-wider text-slate-500">

            <tr>
              <th className="px-5 py-3">Announcement</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Availability / status</th>
              <th className="px-4 py-3">Source</th>
            </tr>

          </thead>

          <tbody className="divide-y divide-slate-100">

            {filtered.map(a => (

              <tr
                key={a.id}
                className="hover:bg-[#F5F8FC]"
              >

                <td className="min-w-[320px] px-5 py-4">

                  <div className="text-sm font-semibold text-ink">
                    {a.title}
                  </div>

                  <div className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-500">
                    {a.description}
                  </div>

                </td>

                <td className="px-4 py-4">

                  <span className="whitespace-nowrap rounded-full bg-[#EAF3FB] px-2.5 py-1 text-[10px] text-[#004578]">
                    {a.category}
                  </span>

                </td>

                <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-600">
                  {a.status}
                </td>

                <td className="px-4 py-4">

                  <a
                    href={a.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:text-[#004578] hover:underline"
                  >
                    {a.sourceLabel || 'Source'}
                    <ExternalLink size={12} />
                  </a>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

        {filtered.length === 0 && (

          <div className="p-10 text-center text-sm text-slate-500">
            No announcements match your filters.
          </div>

        )}

      </div>

    </section>
  );
}
