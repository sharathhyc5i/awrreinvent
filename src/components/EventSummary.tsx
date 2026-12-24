
import { CalendarDays, Sparkles } from "lucide-react";

interface EventSummaryProps {
  items: any[];
}

export default function EventSummary({ items }: EventSummaryProps) {
  const summaryPoints = [
    {
      title: "Agentic AI takes centre stage",
      description:
        "AWS is building towards autonomous agents for coding, business operations and customer service.",
    },
    {
      title: "Security and trust become priorities",
      description:
        "New identity, governance, policy and cost controls aim to make AI agents enterprise-ready.",
    },
    {
      title: "Stronger AI foundations",
      description:
        "Advances in Trainium, Graviton, models, databases and analytics strengthen AWS's full-stack AI ecosystem.",
    },
    {
      title: "Enterprise adoption gains momentum",
      description:
        "Customer partnerships, AI-powered productivity tools and real-world use cases highlight growing adoption.",
    },
    {
      title: "What's next",
      description:
        "Trainium4 (H2 2027), Quick Sheets and Slides, broader GA releases, AI in customer data centres and robotics-led materials discovery.",
    },
  ];

  return (
    <div className="h-full rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <div className="rounded-lg bg-blue-50 p-2">
          <Sparkles className="h-5 w-5 text-blue-600" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Headlines
          </h2>
        </div>
      </div>

      <ul className="space-y-3">
        {summaryPoints.map((point, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
            <p className="text-sm leading-relaxed text-slate-700">
              <span className="font-semibold text-slate-900">
                {point.title}:
              </span>{" "}
              {point.description}
            </p>
          </li>
        ))}
      </ul>

      <div className="mt-5 border-t border-slate-200 pt-4">
        <p className="text-sm font-semibold leading-relaxed text-slate-900">
          AWS is moving beyond AI assistants towards autonomous, enterprise-ready
          agents, with security, infrastructure and cost control at the heart of
          its strategy.
        </p>
      </div>

      <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
      </div>
    </div>
  );
}
