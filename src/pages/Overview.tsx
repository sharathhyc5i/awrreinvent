
import type { Announcement } from "../types";

import EventSummary from "../components/EventSummary";

import CategoryChart from "../charts/CategoryChart";
import ReInventNetworkChart from "../components/ReInventNetworkChart";

type OverviewProps = {
  items: Announcement[];
  d1: Announcement[];
  d2: Announcement[];
};

export default function Overview({
  items,
  d1,
  d2,
}: OverviewProps) {
  return (
    <div className="space-y-5">

      {/* ANNOUNCEMENT NETWORK CHART */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">

        <div className="mb-3">
          <h2 className="text-sm font-semibold text-[#004578]">
            Conversations by Theme
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Explore connections between frequently mentioned
            technologies, products, partners and strategic themes
            across AWS re:Invent 2026 announcements.
          </p>
        </div>

        <ReInventNetworkChart />

      </section>

      {/* EVENT SUMMARY AND CATEGORY CHART */}
      <section className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[0.95fr_1.35fr]">

        {/* EVENT SUMMARY - LEFT */}
        <div className="min-w-0">
          <EventSummary items={items} />
        </div>

        {/* CATEGORY CHART - RIGHT */}
        <div className="min-w-0">
          <CategoryChart />
        </div>

      </section>

    </div>
  );
}
