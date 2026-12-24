
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import AnimatedNetwork from "../components/AnimatedNetwork";

interface LandingPageProps {
  onEnter: () => void;
}

export default function LandingPage({ onEnter }: LandingPageProps) {
  const capabilities = [
    "Announcements",
    "Network Chart",
    "Implications",
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07172F] text-white">

      {/* Background gradients */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 78% 42%, rgba(37, 99, 235, 0.20), transparent 34%),
            radial-gradient(circle at 15% 85%, rgba(8, 145, 178, 0.12), transparent 30%),
            linear-gradient(135deg, #07172F 0%, #0A1F3D 48%, #07172F 100%)
          `,
        }}
      />

      {/* Subtle background grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.25) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(to bottom, transparent, black 20%, black 85%, transparent)",
        }}
      />

      {/* Top branding header */}
      <header className="relative z-20 rounded-b-[2rem] bg-white px-5 py-5 text-slate-900 shadow-lg shadow-black/10 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">

          {/* LEFT BRANDING */}
          <div className="flex min-w-0 items-center gap-4">

{/* Official AWS logo - aligned with event title */}
<div className="mt-3 flex h-auto shrink-0 items-center">
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg"
    alt="Amazon Web Services"
    className="h-[28px] w-auto object-contain sm:h-[32px] lg:h-[36px]"
  />
</div>

            {/* Event name */}
            <p className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl lg:text-[1.7rem]">
              re:Invent 2026
            </p>
          </div>

          {/* RIGHT SIDE: EVENT DATE + MICROSOFT LOGO */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">

            {/* Event date */}
            <div className="hidden text-[0.85rem] font-bold tracking-tight text-slate-900 sm:block lg:text-[0.925rem]">
              November 30 – December 4, 2026
            </div>

            {/* Microsoft logo */}
            <div className="flex h-9 w-[105px] items-center justify-center sm:h-10 sm:w-[120px]">
              <img
                src="https://withfudge.com/logo/microsoft.com"
                alt="Microsoft"
                className="max-h-full max-w-full object-contain"
              />
            </div>

          </div>
        </div>
      </header>

      {/* Main landing page content */}
      <main className="relative z-10 mx-auto grid min-h-[calc(100vh-130px)] w-full max-w-7xl grid-cols-1 items-center gap-6 px-5 py-8 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-5 lg:py-6">

        {/* LEFT CONTENT SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10 flex min-w-0 flex-col justify-center lg:py-6"
        >

          {/* Main heading */}
          <h1 className="max-w-xl text-2xl font-semibold leading-[1.2] tracking-tight text-white sm:text-3xl lg:text-[2.1rem]">
            Tracking Innovation

            <span className="mt-1 block bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
              to uncover future impacts
            </span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-lg text-sm leading-6 text-slate-300 sm:text-base">
            Explore emerging technology trends, and strategic developments
            shaping the cloud, AI, and enterprise technology landscape at
            AWS re:Invent 2026.
          </p>

          {/* CTA buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">

            {/* Enter dashboard */}
            <button
              type="button"
              onClick={onEnter}
              className="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 focus:ring-offset-[#07172F]"
            >
              Event Summary by C5i

              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>

            {/* Official event website */}
            <a
              href="https://aws.amazon.com/events/reinvent/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-white/40 hover:bg-white/10"
            >
              Event Website

              <ExternalLink size={14} />
            </a>

          </div>

          {/* Dashboard capabilities */}
          <div className="mt-8 max-w-xl">

            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              What's in the dashboard
            </p>

            <div className="flex flex-wrap gap-2">
              {capabilities.map((capability) => (
                <span
                  key={capability}
                  className="rounded-full border border-blue-200/15 bg-blue-200/[0.06] px-3 py-1.5 text-[11px] font-medium text-slate-300"
                >
                  {capability}
                </span>
              ))}
            </div>

          </div>

          {/* Technology focus areas */}
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-5 text-[11px] text-slate-400">

            <span>Cloud & Infrastructure</span>

            <span className="text-blue-400">•</span>

            <span>Generative AI & Agents</span>

            <span className="text-blue-400">•</span>

            <span>Data & Security</span>

          </div>

        </motion.section>

        {/* RIGHT ANIMATED NETWORK SECTION */}
        <motion.section
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.85,
            delay: 0.15,
            ease: "easeOut",
          }}
          className="relative flex min-w-0 items-center justify-center lg:pl-2"
          aria-label="Decorative animated technology network"
        >

          {/* Ambient background glow */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[80px]" />

          {/* Network chart container */}
          <div className="relative h-[300px] w-full max-w-[740px] sm:h-[370px] lg:h-[430px]">

            {/* Outer decorative ring */}
            <div className="pointer-events-none absolute inset-0 rounded-full border border-blue-300/[0.07]" />

            {/* Inner decorative ring */}
            <div className="pointer-events-none absolute inset-[5%] rounded-full border border-cyan-300/[0.06]" />

            {/* Animated network */}
            <div className="pointer-events-none relative z-10 h-full w-full -translate-y-6 overflow-visible sm:-translate-y-8 lg:-translate-y-12">
              <AnimatedNetwork />
            </div>

          </div>

          {/* Network caption */}
          <div className="pointer-events-none absolute bottom-1 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#0B2140]/80 px-4 py-2 text-[10px] font-medium tracking-wide text-blue-200/80 backdrop-blur-sm sm:bottom-2">
            Connecting the technologies shaping tomorrow
          </div>

        </motion.section>

      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">

          <p className="text-[10px] text-slate-500">
            Event Intelligence
          </p>

          <p className="text-[10px] text-slate-500">
            Announcements · Insights · Strategic Implications
          </p>

        </div>
      </footer>

    </div>
  );
}
