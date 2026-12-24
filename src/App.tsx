
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";

import Sidebar from "./components/Sidebar";
import EventBanner from "./components/EventBanner";

import Overview from "./pages/Overview";
import Strategy from "./pages/Strategy";
import Announcements from "./pages/Announcements";
import LandingPage from "./pages/LandingPage";

import { announcements } from "./data/announcements";
import { sources } from "./data/sources";

import type { Announcement, PageId } from "./types";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [page, setPage] = useState<PageId>("overview");

  const [selectedAnnouncementId, setSelectedAnnouncementId] =
    useState<string | null>(null);

  const [selectedAnnouncementTitle, setSelectedAnnouncementTitle] =
    useState<string | null>(null);

  const [sidebarExpanded, setSidebarExpanded] = useState(true);

  // Use the same announcement dataset throughout the dashboard.
  // The cast keeps compatibility with the existing Announcement type.
  const items = announcements as unknown as Announcement[];

  const handlePageNavigation = (nextPage: PageId) => {
    setSelectedAnnouncementId(null);
    setSelectedAnnouncementTitle(null);
    setPage(nextPage);
  };

  // Called when a relevant announcement chip is clicked in Strategy.
  const handleAnnouncementSelect = (announcement: Announcement) => {
    setSelectedAnnouncementId(String(announcement.id));
    setSelectedAnnouncementTitle(announcement.title);

    const categoryPageMap: Record<string, PageId> = {
      "Product Launch": "product-launches",
      "Feature Enhancement": "feature-enhancements",
      Partnership: "partnerships",
      "Customer Announcement": "customer-announcements",
      "Roadmap & Disclosures": "roadmap",
    };

    const targetPage = categoryPageMap[announcement.category];

    if (targetPage) {
      setPage(targetPage);
    }
  };

  const pageTitles: Record<PageId, string> = {
    overview: "Event at a Glance",
    strategy: "Implications",
    announcements: "Announcements",
    "product-launches": "Product Launches",
    "feature-enhancements": "Feature Enhancements",
    partnerships: "Partnerships",
    "customer-announcements": "Customer Showcases",
    roadmap: "Roadmap & Disclosures",
    insights: "Insights",
    microsoft: "Microsoft",
  };

  const bannerTitle = pageTitles[page];

  if (!entered) {
    return <LandingPage onEnter={() => setEntered(true)} />;
  }

  const renderPage = () => {
    switch (page) {
      case "overview":
        return (
          <Overview
            items={items}
            d1={[]}
            d2={[]}
          />
        );

      case "strategy":
        return (
          <Strategy
            items={items}
            onSelectAnnouncement={handleAnnouncementSelect}
          />
        );

      case "announcements":
      case "product-launches":
      case "feature-enhancements":
      case "partnerships":
      case "customer-announcements":
      case "roadmap":
        return (
          <Announcements
            page={page}
            onNavigate={handlePageNavigation}
            selectedAnnouncementId={selectedAnnouncementId}
            selectedAnnouncementTitle={selectedAnnouncementTitle}
          />
        );

      default:
        return (
          <Overview
            items={items}
            d1={[]}
            d2={[]}
          />
        );
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F5F8FC]">
      <Sidebar
        page={page}
        onNavigate={handlePageNavigation}
        expanded={sidebarExpanded}
        onToggle={() => setSidebarExpanded((prev) => !prev)}
      />

      <main className="flex h-screen min-w-0 flex-1 flex-col overflow-hidden bg-[#F5F8FC]">
        <div className="shrink-0 px-4 pt-3 sm:px-5 md:px-7 lg:px-8">
          <div className="mx-auto w-full max-w-[1800px]">
            <EventBanner title={bannerTitle} />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
          <div className="mx-auto w-full max-w-[1800px] space-y-5 px-4 py-4 sm:px-5 md:px-7 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="w-full min-w-0"
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>

            <footer className="border-t border-slate-200 pb-8 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-[11px] text-slate-400">
                  AWS re:Invent 2026 | Event Intelligence Dashboard
                </div>

                <div className="flex flex-wrap gap-4">
                  {sources.map((source) => (
                    <a
                      key={`${source.label}-${source.url}`}
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] text-[#0078D4] hover:underline"
                    >
                      {source.label}
                      <ExternalLink size={11} />
                    </a>
                  ))}
                </div>
              </div>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
