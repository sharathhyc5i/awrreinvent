
import { useMemo, useState, useEffect, useRef } from "react";

import {
  Search,
  ExternalLink,
  Megaphone,
  Sparkles,
  Layers3,
  Handshake,
  Building2,
  Target,
  X,
} from "lucide-react";

import {
  announcements,
  announcementCategories,
  type AnnouncementCategory,
} from "../data/announcements";

import type { PageId } from "../types";

interface AnnouncementsProps {
  page: PageId;
  onNavigate: (page: PageId) => void;
  selectedAnnouncementId?: string | null;
  selectedAnnouncementTitle?: string | null;
}

interface CategoryConfig {
  title: string;
  icon: typeof Megaphone;
  description: string;
}

const categoryPageMap: Partial<Record<PageId, AnnouncementCategory>> = {
  "product-launches": "Product Launch",
  "feature-enhancements": "Feature Enhancement",
  partnerships: "Partnership",
  "customer-announcements": "Customer Announcement",
  roadmap: "Roadmap & Strategy",
};

const categoryConfig: Record<AnnouncementCategory, CategoryConfig> = {
  "Product Launch": {
    title: "Product Launches",
    icon: Sparkles,
    description:
      "New AWS products, services, platforms and infrastructure announcements.",
  },
  "Feature Enhancement": {
    title: "Feature Enhancements",
    icon: Layers3,
    description:
      "New capabilities, integrations, upgrades and improvements across AWS services.",
  },
  Partnership: {
    title: "Partnerships",
    icon: Handshake,
    description:
      "Strategic collaborations, technology partnerships and ecosystem expansions.",
  },
  "Customer Announcement": {
    title: "Customer Announcements & Showcases",
    icon: Building2,
    description:
      "Enterprise adoption, customer deployments and real-world AWS technology applications.",
  },
  "Roadmap & Strategy": {
    title: "Roadmap & Strategic Disclosures",
    icon: Target,
    description:
      "Future technology roadmaps, infrastructure direction and strategic disclosures.",
  },
};

const categoryStyles: Record<AnnouncementCategory, string> = {
  "Product Launch": "bg-blue-50 text-blue-700 border-blue-100",
  "Feature Enhancement": "bg-indigo-50 text-indigo-700 border-indigo-100",
  Partnership: "bg-violet-50 text-violet-700 border-violet-100",
  "Customer Announcement": "bg-sky-50 text-sky-700 border-sky-100",
  "Roadmap & Strategy": "bg-slate-100 text-slate-700 border-slate-200",
};

const hasValidValue = (value?: string | null): boolean => {
  return Boolean(
    value &&
      value.trim() !== "" &&
      value.trim().toLowerCase() !== "not specified"
  );
};

const normalizeText = (value?: string | number | null): string => {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
};

// --------------------------------------------------
// ANNOUNCEMENT CARD
// --------------------------------------------------

function AnnouncementCard({
  item,
  isSelected,
}: {
  item: (typeof announcements)[number];
  isSelected: boolean;
}) {
  const config = categoryConfig[item.category];
  const Icon = config.icon;

  const hasDate = hasValidValue(item.date);
  const hasSource = hasValidValue(item.sourceUrl);
  const hasSourceLabel = hasValidValue(item.sourceLabel);

  return (
    <article
      id={`announcement-${String(item.id)}`}
      data-announcement-id={String(item.id)}
      data-announcement-title={normalizeText(item.title)}
      className={`
        group flex h-full min-w-0 flex-col overflow-hidden rounded-xl
        border bg-white shadow-sm transition-all duration-200
        ${
          isSelected
            ? "border-[#0078D4] ring-2 ring-blue-200 shadow-md"
            : "border-slate-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
        }
      `}
    >
      <div className="flex items-start gap-3 px-4 pt-3 pb-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
          <Icon size={18} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="line-clamp-3 text-sm font-semibold leading-5 text-slate-900">
            {item.title}
          </h3>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${categoryStyles[item.category]}`}
            >
              {item.category}
            </span>

            {hasDate && (
              <span className="text-xs text-slate-500">{item.date}</span>
            )}
          </div>
        </div>
      </div>

      <div className="px-4 pt-3 pb-3">
        <p className="text-sm leading-5 text-slate-600">{item.synopsis}</p>
      </div>

      <div className="mt-auto flex min-h-[44px] items-center border-t border-slate-100 px-4 py-2">
        {hasSource ? (
          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View source for ${item.title}`}
            className="ml-auto inline-flex h-8 max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-blue-200 bg-white px-3 text-xs font-semibold text-blue-600 transition-all duration-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
          >
            <span className="max-w-[220px] truncate">
              {hasSourceLabel ? item.sourceLabel : "View official source"}
            </span>

            <ExternalLink size={13} className="shrink-0" />
          </a>
        ) : (
          <div className="w-full" />
        )}
      </div>
    </article>
  );
}

// --------------------------------------------------
// COMPACT STAT CARD
// --------------------------------------------------

function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: number;
  icon: typeof Megaphone;
}) {
  return (
    <div className="flex h-[68px] min-w-[155px] flex-1 items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium leading-tight text-slate-500">
          {label}
        </p>

        <p className="mt-0.5 text-2xl font-bold leading-tight tracking-tight text-slate-900">
          {value}
        </p>
      </div>

      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-blue-700">
        <Icon size={14} />
      </div>
    </div>
  );
}

// --------------------------------------------------
// MAIN ANNOUNCEMENTS PAGE
// --------------------------------------------------

export default function Announcements({
  page,
  onNavigate,
  selectedAnnouncementId,
  selectedAnnouncementTitle,
}: AnnouncementsProps) {
  const activeCategory = categoryPageMap[page];

  const pageContainerRef = useRef<HTMLDivElement>(null);

  const [searchTerm, setSearchTerm] = useState("");

  // The parent Announcements page always represents All Categories.
  // Category pages are determined by the active sidebar page.
  const effectiveCategory = activeCategory || "All";

  // --------------------------------------------------
  // RESET SEARCH WHEN PAGE CHANGES
  // --------------------------------------------------

  useEffect(() => {
    setSearchTerm("");
  }, [page]);

  // --------------------------------------------------
  // FILTER ANNOUNCEMENTS
  // --------------------------------------------------

  const filteredAnnouncements = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return announcements.filter((item) => {
      const matchesCategory =
        effectiveCategory === "All" ||
        item.category === effectiveCategory;

      const matchesSearch =
        query === "" ||
        item.title.toLowerCase().includes(query) ||
        item.synopsis.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        (item.sourceLabel || "").toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, effectiveCategory]);

  // --------------------------------------------------
  // FIND THE EXACT SELECTED ANNOUNCEMENT
  // --------------------------------------------------

  const selectedAnnouncement = useMemo(() => {
    if (!selectedAnnouncementId && !selectedAnnouncementTitle) {
      return null;
    }

    const idMatch = announcements.find(
      (item) =>
        selectedAnnouncementId &&
        String(item.id) === String(selectedAnnouncementId)
    );

    if (idMatch) return idMatch;

    const normalizedTitle = normalizeText(selectedAnnouncementTitle);

    if (!normalizedTitle) return null;

    return (
      announcements.find(
        (item) => normalizeText(item.title) === normalizedTitle
      ) ||
      announcements.find((item) => {
        const itemTitle = normalizeText(item.title);

        return (
          itemTitle.includes(normalizedTitle) ||
          normalizedTitle.includes(itemTitle)
        );
      }) ||
      null
    );
  }, [selectedAnnouncementId, selectedAnnouncementTitle]);

  // --------------------------------------------------
  // SCROLL TO TOP ON NORMAL CATEGORY NAVIGATION
  // --------------------------------------------------

  useEffect(() => {
    if (selectedAnnouncementId || selectedAnnouncementTitle) {
      return;
    }

    const frameId = requestAnimationFrame(() => {
      let element = pageContainerRef.current?.parentElement;
      let scrollableParent: HTMLElement | null = null;

      while (element) {
        const styles = window.getComputedStyle(element);

        const isScrollable =
          /(auto|scroll)/.test(styles.overflowY) &&
          element.scrollHeight > element.clientHeight;

        if (isScrollable) {
          scrollableParent = element;
          break;
        }

        element = element.parentElement;
      }

      if (scrollableParent) {
        scrollableParent.scrollTop = 0;
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, [page, selectedAnnouncementId, selectedAnnouncementTitle]);

  // --------------------------------------------------
  // SCROLL TO THE SELECTED ANNOUNCEMENT CARD
  // --------------------------------------------------

  useEffect(() => {
    if (!selectedAnnouncement) return;

    let firstFrame = 0;
    let secondFrame = 0;
    let thirdFrame = 0;

    const scrollToSelectedCard = () => {
      const target = document.getElementById(
        `announcement-${String(selectedAnnouncement.id)}`
      );

      if (!target) return;

      let element = pageContainerRef.current?.parentElement;
      let scrollableParent: HTMLElement | null = null;

      while (element) {
        const styles = window.getComputedStyle(element);

        const isScrollable =
          /(auto|scroll)/.test(styles.overflowY) &&
          element.scrollHeight > element.clientHeight;

        if (isScrollable) {
          scrollableParent = element;
          break;
        }

        element = element.parentElement;
      }

      if (scrollableParent) {
        const parentRect = scrollableParent.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();

        const targetPosition =
          scrollableParent.scrollTop +
          targetRect.top -
          parentRect.top -
          scrollableParent.clientHeight / 2 +
          targetRect.height / 2;

        scrollableParent.scrollTo({
          top: Math.max(0, targetPosition),
          behavior: "smooth",
        });
      } else {
        target.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    };

    firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        thirdFrame = requestAnimationFrame(scrollToSelectedCard);
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
      cancelAnimationFrame(thirdFrame);
    };
  }, [
    selectedAnnouncement,
    selectedAnnouncementId,
    selectedAnnouncementTitle,
    page,
    effectiveCategory,
  ]);

  // --------------------------------------------------
  // GROUP ANNOUNCEMENTS BY CATEGORY
  // --------------------------------------------------

  const groupedAnnouncements = announcementCategories
    .map((category) => ({
      category,
      items: filteredAnnouncements.filter(
        (item) => item.category === category
      ),
    }))
    .filter((group) => group.items.length > 0);

  // --------------------------------------------------
  // KPI COUNTS
  // --------------------------------------------------

  const totalAnnouncements = announcements.length;

  const productLaunchCount = announcements.filter(
    (item) => item.category === "Product Launch"
  ).length;

  const featureCount = announcements.filter(
    (item) => item.category === "Feature Enhancement"
  ).length;

  const partnershipCount = announcements.filter(
    (item) => item.category === "Partnership"
  ).length;

  const customerCount = announcements.filter(
    (item) => item.category === "Customer Announcement"
  ).length;

  const roadmapCount = announcements.filter(
    (item) => item.category === "Roadmap & Strategy"
  ).length;

  // KPI cards are visible on the parent Announcements page.
  const showKpiCards = effectiveCategory === "All";

  // --------------------------------------------------
  // RESET FILTERS
  // --------------------------------------------------

  const clearFilters = () => {
    setSearchTerm("");
    onNavigate("announcements");
  };

  const hasActiveFilters =
    searchTerm.length > 0 || effectiveCategory !== "All";

  // --------------------------------------------------
  // PAGE UI
  // --------------------------------------------------

  return (
    <div
      ref={pageContainerRef}
      className="w-full min-w-0 space-y-6 pb-8"
    >
      {/* PAGE DESCRIPTION */}

      <section>
        <div className="mt-1 flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-700 text-white shadow-sm">
            <Megaphone size={21} />
          </div>

          <div className="min-w-0">
            <p className="max-w-3xl text-sm leading-6 text-slate-500">
              Explore the complete AWS re:Invent 2026 announcement
              landscape, covering product launches, feature
              enhancements, strategic partnerships, customer
              implementations and future technology roadmaps.
            </p>
          </div>
        </div>
      </section>

      {/* KPI SECTION */}

      {showKpiCards && (
        <section className="w-full">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            <StatCard
              label="Total Announcements"
              value={totalAnnouncements}
              icon={Megaphone}
            />

            <StatCard
              label="Product Launches"
              value={productLaunchCount}
              icon={Sparkles}
            />

            <StatCard
              label="Feature Enhancements"
              value={featureCount}
              icon={Layers3}
            />

            <StatCard
              label="Partnerships"
              value={partnershipCount}
              icon={Handshake}
            />

            <StatCard
              label="Customer Showcases"
              value={customerCount}
              icon={Building2}
            />

            <StatCard
              label="Roadmap & Disclosures"
              value={roadmapCount}
              icon={Target}
            />
          </div>
        </section>
      )}

      {/* SEARCH */}

      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-800">
              Explore
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Search by announcement, category or keyword.
            </p>
          </div>

          <Search size={17} className="shrink-0 text-blue-700" />
        </div>

        {/* FULL-WIDTH KEYWORD SEARCH */}

        <div className="relative min-w-0">
          <Search
            size={17}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search announcements, keywords or technologies..."
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-10 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-blue-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* RESULTS COUNT */}

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-800">
              {filteredAnnouncements.length}
            </span>{" "}
            of {totalAnnouncements} announcements
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 transition hover:text-blue-900"
            >
              <X size={13} />
              Clear filters
            </button>
          )}
        </div>
      </section>

      {/* ANNOUNCEMENT CATEGORY SECTIONS */}

      <div className="space-y-7">
        {groupedAnnouncements.map((group) => (
          <section key={group.category} className="min-w-0">
            <div className="grid grid-cols-1 auto-rows-fr gap-4 xl:grid-cols-2">
              {group.items.map((item) => {
                const isSelected =
                  Boolean(selectedAnnouncement) &&
                  String(item.id) === String(selectedAnnouncement?.id);

                return (
                  <AnnouncementCard
                    key={item.id}
                    item={item}
                    isSelected={isSelected}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* EMPTY STATE */}

      {filteredAnnouncements.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <Search size={28} className="mx-auto text-slate-300" />

          <h3 className="mt-3 text-sm font-semibold text-slate-800">
            No announcements found
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Try changing your search term or category filter.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-800"
          >
            <X size={13} />
            Reset filters
          </button>
        </div>
      )}

      {/* FOOTER */}

      <div className="border-t border-slate-200 pt-4">
        <p className="text-center text-[11px] text-slate-400">
          AWS re:Invent 2026 | Announcement Intelligence Tracker
        </p>
      </div>
    </div>
  );
}
