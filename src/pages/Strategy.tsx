
import type { Announcement } from "../types";

import {
  Code2,
  Network,
  ShieldCheck,
  BriefcaseBusiness,
  Cpu,
  Database,
  ArrowUpRight,
} from "lucide-react";

type StrategyProps = {
  items: Announcement[];
  onSelectAnnouncement: (announcement: Announcement) => void;
};

const strategicInsights = [
  {
    id: 1,
    title: "Advancing Towards Autonomous & Collaborative Software Development",
    icon: Code2,
    announcements: [
      "Shared Kiro Crew",
      "Amazon Ergo",
      "Project C2",
      "Ops Agent",
      "Cognition–Devin Integration",
    ],
    synopsis:
      "AWS is evolving software development from AI-assisted coding towards collaborative, autonomous engineering, where agents can build, review, debug and manage software workflows.",
    broaderStrategy:
      "Establishing an agent-led development ecosystem that connects coding, engineering intelligence and IT operations, reducing manual intervention across the software lifecycle.",
    implication:
      "Greater developer dependence on integrated agent ecosystems, shared workflows and customizable models could shift enterprise adoption towards competing development platforms.",
  },
  {
    id: 2,
    title: "Establishing a Unified Enterprise AI Management & Governance Layer",
    icon: Network,
    announcements: [
      "Bedrock Gateway",
      "Smart Routing",
      "AWS Greenlight",
      "AWS Context",
      "AI Cost Governance",
    ],
    synopsis:
      "AWS is making enterprise AI easier to manage through centralized model access, intelligent routing, spending controls and policy-driven agent governance.",
    broaderStrategy:
      "Building a unified enterprise AI control layer that simplifies multi-model adoption while improving cost efficiency, operational oversight and trust in autonomous agents.",
    implication:
      "Simplified model management, cost-efficient routing and centralized governance could raise enterprise expectations for AI platforms, pricing and scalability.",
  },
  {
    id: 3,
    title: "Extending Cloud Security to the Agentic AI Ecosystem",
    icon: ShieldCheck,
    announcements: [
      "AWS Continuum",
      "IAM for Agents",
      "EKS Workload Identity",
      "AWS Assurance",
      "Daybreak Integration",
    ],
    synopsis:
      "AWS is extending cloud security into the agentic era, focusing on agent discovery, verifiable identities, automated threat response and continuous compliance.",
    broaderStrategy:
      "Positioning security as a foundation for agent adoption, with integrated controls to discover, authenticate, monitor and protect autonomous agents across cloud environments.",
    implication:
      "Integrated agent identity, cross-cloud security and automated compliance could reshape enterprise security priorities and increase competition for security budgets.",
  },
  {
    id: 4,
    title: "Expanding AI Across Enterprise Productivity & Customer Experiences",
    icon: BriefcaseBusiness,
    announcements: [
      "AWS Quick",
      "Amazon Connect Customer",
      "AllianzGPT",
      "TUI",
      "MUFG",
      "Big C",
    ],
    synopsis:
      "AWS is expanding AI beyond technical teams into everyday business operations, employee productivity and customer-facing interactions.",
    broaderStrategy:
      "Moving deeper into enterprise applications and business workflows, using AI agents to automate routine tasks, improve employee productivity and deliver more responsive customer experiences.",
    implication:
      "Expansion into workplace productivity and customer-facing AI could intensify competition for enterprise AI budgets and accelerate adoption of alternative productivity ecosystems.",
  },
  {
    id: 5,
    title: "Building a Vertically Integrated AI Infrastructure Ecosystem",
    icon: Cpu,
    announcements: [
      "Trainium3SR",
      "Trainium4 Roadmap",
      "Graviton5",
      "Nitro v7",
      "NVIDIA Vera Rubin / Rubin EC2",
    ],
    synopsis:
      "AWS is deepening its custom silicon and accelerated computing strategy to support growing AI workloads while improving inference speed, infrastructure efficiency and performance.",
    broaderStrategy:
      "Building a vertically integrated AI infrastructure stack that combines proprietary chips, advanced networking and leading GPU platforms to improve AI economics at scale.",
    implication:
      "Custom silicon, improved compute economics and expanded NVIDIA capabilities could strengthen infrastructure cost-performance advantages for large-scale AI workloads.",
  },
  {
    id: 6,
    title: "Connecting Enterprise Data, Business Context & Agentic AI",
    icon: Database,
    announcements: [
      "AWS Context",
      "Aurora–S3 Tables Integration",
      "Athena with DuckDB",
    ],
    synopsis:
      "AWS is connecting operational data, analytics and business context to make enterprise information more accessible and actionable for AI agents.",
    broaderStrategy:
      "Establishing an AI-ready enterprise data foundation that enables agents to understand business relationships, retrieve relevant information and support context-aware decision-making.",
    implication:
      "Deeper integration of enterprise data and business context could strengthen platform stickiness, improve agent effectiveness and influence enterprise data-platform decisions.",
  },
];

const announcementAliases: Record<string, string[]> = {
  "Shared Kiro Crew": ["kiro crew", "shared kiro crew", "kiro-crew"],
  "Amazon Ergo": ["amazon ergo", "amazon-ergo"],
  "Project C2": ["project c2", "project-c2"],
  "Ops Agent": ["ops agent", "ops-agent"],
  "Cognition–Devin Integration": [
    "cognition devin",
    "devin integration",
    "cognition",
  ],
  "Bedrock Gateway": ["bedrock gateway", "bedrock-gateway"],
  "Smart Routing": ["smart routing"],
  "AWS Greenlight": ["aws greenlight", "greenlight"],
  "AWS Context": ["aws context"],
  "AI Cost Governance": ["ai cost governance"],
  "AWS Continuum": ["aws continuum", "continuum"],
  "IAM for Agents": ["iam for agents", "iam agents"],
  "EKS Workload Identity": [
    "eks workload identity",
    "workload identity",
    "eks identity",
  ],
  "AWS Assurance": ["aws assurance"],
  "Daybreak Integration": ["daybreak integration", "daybreak"],
  "AWS Quick": ["aws quick"],
  "Amazon Connect Customer": ["amazon connect", "connect customer"],
  AllianzGPT: ["allianzgpt"],
  TUI: ["tui"],
  MUFG: ["mufg"],
  "Big C": ["big c"],
  Trainium3SR: ["trainium3sr"],
  "Trainium4 Roadmap": ["trainium4"],
  Graviton5: ["graviton5"],
  "Nitro v7": ["nitro v7"],
  "NVIDIA Vera Rubin / Rubin EC2": ["vera rubin", "rubin ec2"],
  "Aurora–S3 Tables Integration": ["aurora s3 tables"],
  "Athena with DuckDB": ["athena duckdb"],
  "Aurora Database Enhancements": [
    "aurora database enhancements",
    "aurora database",
    "aurora enhancements",
    "database enhancements",
  ],
};

const normalizeText = (
  value: string | number | null | undefined
): string =>
  String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

const findAnnouncement = (
  label: string,
  items: Announcement[]
): Announcement | undefined => {
  const aliases = announcementAliases[label] ?? [label];

  const normalizedAliases = aliases
    .map(normalizeText)
    .filter(Boolean);

  const exactMatch = items.find((item) => {
    const title = normalizeText(item.title);
    const id = normalizeText(item.id);

    return normalizedAliases.some(
      (alias) => title === alias || id === alias
    );
  });

  if (exactMatch) return exactMatch;

  const partialMatch = items.find((item) => {
    const title = normalizeText(item.title);

    return normalizedAliases.some((alias) =>
      title.includes(alias)
    );
  });

  if (partialMatch) return partialMatch;

  return items.find((item) => {
    const title = normalizeText(item.title);

    return normalizedAliases.some((alias) => {
      const words = alias.match(/[a-z0-9]+/g) ?? [];

      return (
        words.length > 0 &&
        words.every((word) => title.includes(word))
      );
    });
  });
};

export default function Strategy({
  items,
  onSelectAnnouncement,
}: StrategyProps) {
  return (
    <div className="w-full min-w-0 space-y-4">

      {/* Strategic Overview */}
      <section className="rounded-xl border border-[#CFE3F7] bg-gradient-to-r from-[#EAF3FB] to-white px-4 py-3 md:px-5">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0078D4] shadow-sm">
            <ArrowUpRight size={19} />
          </div>

          <p className="pt-0.5 text-xs leading-5 text-slate-600">
            AWS is bringing together agentic AI, enterprise applications,
            cloud infrastructure, security and data into a more integrated
            technology ecosystem. The six strategic focus areas highlight
            where its investments are heading and the broader implications
            for the enterprise technology landscape.
          </p>
        </div>
      </section>

      {/* Strategic Focus Areas */}
      <section>
        <div className="mb-3">
          <h2 className="text-base font-semibold text-[#004578]">
            Focus Areas
          </h2>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 items-stretch">
          {strategicInsights.map((insight) => {
            const Icon = insight.icon;

            return (
              <article
                key={insight.id}
                className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >

                {/* Card Header */}
                <div className="flex items-start border-b border-slate-100 bg-gradient-to-r from-[#F1F7FD] to-white px-4 py-3">
                  <div className="flex w-full items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-1 text-[9px] font-semibold uppercase tracking-wider text-[#0078D4]">
                        Strategic Focus {String(insight.id).padStart(2, "0")}
                      </div>

                      <h3 className="text-sm font-semibold leading-5 text-slate-900">
                        {insight.title}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col gap-2.5 p-3.5">

                  {/* Relevant Announcements */}
                  <div>
                    <div className="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                      Relevant Announcements
                    </div>

                    <div className="flex flex-wrap content-start gap-1.5">
                      {insight.announcements.map((label) => {
                        const matchedAnnouncement = findAnnouncement(
                          label,
                          items
                        );

                        return (
                          <button
                            key={label}
                            type="button"
                            disabled={!matchedAnnouncement}
                            onClick={() => {
                              if (matchedAnnouncement) {
                                onSelectAnnouncement(matchedAnnouncement);
                              }
                            }}
                            title={
                              matchedAnnouncement
                                ? `View ${matchedAnnouncement.title} announcement`
                                : "Announcement match not found in the announcements dataset"
                            }
                            aria-label={
                              matchedAnnouncement
                                ? `Open ${matchedAnnouncement.title} in Announcements`
                                : `${label} announcement match not found`
                            }
                            className={`
                              inline-flex items-center gap-1
                              rounded-full border
                              px-2 py-1
                              text-[10px] font-semibold leading-tight
                              transition-all duration-200
                              ${
                                matchedAnnouncement
                                  ? "border-[#CFE3F7] bg-[#F1F7FD] text-[#005A9E] cursor-pointer hover:border-[#0078D4] hover:bg-[#DCEEFF] hover:text-[#004578] hover:shadow-sm active:scale-95"
                                  : "border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed"
                              }
                            `}
                          >
                            {label}

                            {matchedAnnouncement && (
                              <ArrowUpRight
                                size={10}
                                className="shrink-0 opacity-60"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Synopsis - Outside Blue Box */}
                  <div>
                    <p className="text-xs leading-[20px] text-slate-600">
                      {insight.synopsis}
                    </p>
                  </div>

                  {/* Blue Box - Equal Height and Compact */}
                  <div className="mt-auto min-h-[150px] rounded-lg border border-[#D9E9F8] bg-[#F1F7FD] px-3 py-2">

                    {/* Broader Strategic Direction */}
                    <div>
                      <div className="mb-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#005A9E]">
                      </div>

                      <ul className="list-disc pl-4 text-xs leading-[18px] text-slate-700">
                        <li>{insight.broaderStrategy}</li>
                      </ul>
                    </div>

                    {/* Industry Implications */}
                    <div className="mt-1.5">
                      <div className="mb-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#005A9E]">
                      </div>

                      <ul className="list-disc pl-4 text-xs leading-[18px] text-slate-700">
                        <li>{insight.implication}</li>
                      </ul>
                    </div>

                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
