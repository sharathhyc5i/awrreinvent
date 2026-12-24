import { useState } from "react";
import type { ReactNode } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/topbar";

import type { PageId } from "../types";

interface Props {
  page: PageId;
  onNavigate: (page: PageId) => void;
  children: ReactNode;
}

export default function DashboardLayout({ page, onNavigate, children }: Props) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-mist">
      {/* LEFT SIDEBAR */}
      <Sidebar
        page={page}
        onNavigate={onNavigate}
        expanded={expanded}
        onToggle={() => setExpanded((v) => !v)}
      />

      {/* RIGHT WORKSPACE */}
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Fixed top header */}
        <Topbar />

        {/* Independently scrollable content */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <div className="mx-auto max-w-[1600px] px-5 py-7 md:px-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
