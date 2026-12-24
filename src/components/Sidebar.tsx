
import {
  Home,
  Target,
  Megaphone,
  Package,
  Sparkles,
  Handshake,
  Users,
  ChevronLeft,
  Menu,
  Lightbulb,
} from "lucide-react";

import type { ComponentType } from "react";
import type { PageId } from "../types";

interface SidebarProps {
  page: PageId;
  onNavigate: (page: PageId) => void;
  expanded: boolean;
  onToggle: () => void;
}

type NavItem = {
  id: PageId;
  label: string;
  icon: ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
  }>;
};

export default function Sidebar({
  page,
  onNavigate,
  expanded,
  onToggle,
}: SidebarProps) {
  // MAIN NAVIGATION
  const mainItems: NavItem[] = [
    {
      id: "overview",
      label: "Key Highlights",
      icon: Home,
    },
    {
      id: "strategy",
      label: "Implications",
      icon: Lightbulb,
    },
  ];

  // ANNOUNCEMENT CATEGORIES
  const announcementItems: NavItem[] = [
    {
      id: "product-launches",
      label: "Product Launches",
      icon: Package,
    },
    {
      id: "feature-enhancements",
      label: "Feature Enhancements",
      icon: Sparkles,
    },
    {
      id: "partnerships",
      label: "Partnerships",
      icon: Handshake,
    },
    {
      id: "customer-announcements",
      label: "Customer Showcases",
      icon: Users,
    },
    {
      id: "roadmap",
      label: "Roadmap & Disclosures",
      icon: Target,
    },
  ];

  // REUSABLE NAVIGATION BUTTON
  const renderNavItem = (
    item: NavItem,
    active: boolean,
    indented = false
  ) => {
    const Icon = item.icon;

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => onNavigate(item.id)}
        title={!expanded ? item.label : undefined}
        aria-label={item.label}
        aria-current={active ? "page" : undefined}
        className={`
          group relative flex w-full min-w-0 items-center gap-2.5
          rounded-lg px-3 py-2
          text-left
          transition-all duration-200
          ${expanded ? "" : "justify-center"}
          ${indented && expanded ? "w-full" : ""}
          ${
            active
              ? "bg-[#0078D4] text-white shadow-sm font-semibold"
              : "text-slate-200 hover:bg-white/10 hover:text-white"
          }
        `}
      >
        <Icon
          size={18}
          strokeWidth={active ? 2.3 : 1.8}
          className="shrink-0"
        />

        {expanded && (
          <span className="min-w-0 flex-1 text-[12px] font-medium leading-[1.35rem]">
            {item.label}
          </span>
        )}

        {active && expanded && (
          <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-white" />
        )}
      </button>
    );
  };

  return (
    <aside
      className={`
        relative flex h-screen shrink-0 flex-col
        overflow-hidden
        bg-[#102A56]
        border-r border-[#183B70]
        text-white
        transition-[width] duration-300 ease-in-out
        ${expanded ? "w-[280px]" : "w-[76px]"}
      `}
    >
      {/* SIDEBAR HEADER */}

      <div
        className={`
          flex h-[64px] shrink-0 items-center
          border-b border-white/10
          ${
            expanded
              ? "justify-between px-4"
              : "justify-center px-2"
          }
        `}
      >
        {expanded && (
          <div className="flex min-w-0 items-center gap-3">

            {/* OFFICIAL AWS LOGO */}

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white p-1">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
                alt="AWS"
                className="h-full w-full object-contain"
              />
            </div>

            {/* EVENT TITLE */}

            <div className="min-w-0">
              <p className="text-lg font-bold leading-tight tracking-tight text-white">
                re:Invent 2026
              </p>

              <p className="mt-0.5 whitespace-nowrap text-xs font-medium tracking-wide text-sky-200">
                Event Coverage
              </p>
            </div>
          </div>
        )}

        {/* COLLAPSE / EXPAND BUTTON */}

        <button
          type="button"
          onClick={onToggle}
          title={expanded ? "Collapse sidebar" : "Expand sidebar"}
          aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"}
          aria-expanded={expanded}
          className="
            flex h-8 w-8 shrink-0
            items-center justify-center
            rounded-lg
            text-white
            transition-all duration-200
            hover:bg-white/15
          "
        >
          {expanded ? (
            <ChevronLeft size={19} />
          ) : (
            <Menu size={19} />
          )}
        </button>
      </div>

      {/* NAVIGATION */}

      <nav
        className="
          min-h-0 flex-1
          flex flex-col justify-between
          overflow-hidden
          px-3 py-5
        "
      >
        {/* INTELLIGENCE SECTION */}

        <div>
          {expanded && (
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[1.4px] text-blue-200/70">
              Intelligence
            </p>
          )}

          {/* MAIN NAVIGATION */}

          <div className="space-y-2">
            {mainItems.map((item) =>
              renderNavItem(item, page === item.id)
            )}
          </div>
        </div>

        {/* EVENT COVERAGE */}

        <div className="flex-1 pt-6">
          {expanded && (
            <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[1.4px] text-blue-200/70">
              Event Coverage
            </p>
          )}

          {/* ANNOUNCEMENTS PARENT */}

          <button
            type="button"
            onClick={() => onNavigate("announcements")}
            title={!expanded ? "Announcements" : undefined}
            aria-label="Announcements"
            aria-current={
              page === "announcements" ? "page" : undefined
            }
            className={`
              flex w-full items-center gap-2.5
              rounded-lg px-3 py-2
              text-left
              transition-all duration-200
              ${expanded ? "" : "justify-center"}
              ${
                page === "announcements"
                  ? "bg-white text-[#0078D4] shadow-sm font-semibold"
                  : "text-slate-200 hover:bg-white/10 hover:text-white"
              }
            `}
          >
            <Megaphone size={18} className="shrink-0" />

            {expanded && (
              <span className="flex-1 text-left text-[12px] font-semibold">
                Announcements
              </span>
            )}
          </button>

          {/* ANNOUNCEMENT SUBMENU */}

          {expanded && (
            <div className="ml-4 mt-2 space-y-2 border-l border-white/20 pl-2">
              {announcementItems.map((item) =>
                renderNavItem(
                  item,
                  page === item.id,
                  true
                )
              )}
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}
