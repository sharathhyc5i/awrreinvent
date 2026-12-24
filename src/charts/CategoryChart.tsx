
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type CategoryDatum = {
  category: string;
  announcements: number;
  percentage: number;
  color: string;
};

// Category distribution aligned with ReInventNetworkChart.tsx.
const categoryData: CategoryDatum[] = [
  {
    category: "Security & Identity",
    announcements: 9,
    percentage: 12.9,
    color: "#c6337f",
  },
  {
    category: "Compute & Infrastructure",
    announcements: 7,
    percentage: 10.0,
    color: "#6a5fd8",
  },
  {
    category: "Agents & Developer Tools",
    announcements: 6,
    percentage: 8.6,
    color: "#e8642c",
  },
  {
    category: "Data & Analytics",
    announcements: 6,
    percentage: 8.6,
    color: "#1e8fb0",
  },
  {
    category: "Operations & Cost",
    announcements: 6,
    percentage: 8.6,
    color: "#d6a21b",
  },
  {
    category: "AI Models & Governance",
    announcements: 5,
    percentage: 7.1,
    color: "#2a9d52",
  },
  {
    category: "Other Conversations",
    announcements: 31,
    percentage: 44.3,
    color: "#94a3b8",
  },
];

export default function CategoryDistributionChart() {
  return (
    <section className="w-full rounded-xl border border-slate-100 bg-white p-5">
      {/* Chart heading */}
      <div className="mb-5">
        <h3 className="text-lg font-semibold tracking-tight text-slate-900">
          Category Breakdown
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Distribution of announcements across technology categories.
        </p>
      </div>

      {/* Horizontal bar chart */}
      <div className="h-[390px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={categoryData}
            layout="vertical"
            margin={{ top: 4, right: 35, bottom: 8, left: 12 }}
            barCategoryGap="25%"
          >
            <CartesianGrid
              horizontal={false}
              stroke="#e5e7eb"
              strokeDasharray="3 4"
            />

            <XAxis
              type="number"
              domain={[0, 50]}
              ticks={[0, 10, 20, 30, 40, 50]}
              tickFormatter={(value: number) => `${value}%`}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#737b89", fontSize: 12 }}
            />

            <YAxis
              type="category"
              dataKey="category"
              width={190}
              axisLine={false}
              tickLine={false}
              interval={0}
              tick={{ fill: "#596273", fontSize: 12 }}
            />

            {/* Hover tooltip showing count and percentage */}
            <Tooltip
              cursor={{ fill: "#f3f6fb" }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;

                const item = payload[0].payload as CategoryDatum;

                return (
                  <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-lg">
                    <p className="mb-2 text-sm font-semibold text-slate-900">
                      {item.category}
                    </p>

                    <p className="text-sm text-slate-600">
                      Announcements:{" "}
                      <span className="font-semibold text-slate-900">
                        {item.announcements}
                      </span>
                    </p>

                    <p className="mt-1 text-sm text-slate-600">
                      Percentage:{" "}
                      <span className="font-semibold text-slate-900">
                        {item.percentage.toFixed(1)}%
                      </span>
                    </p>
                  </div>
                );
              }}
            />

            {/* Individual theme colours */}
            <Bar
              dataKey="percentage"
              radius={[0, 7, 7, 0]}
              maxBarSize={27}
              isAnimationActive
              animationDuration={900}
            >
              {categoryData.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={entry.color}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Chart footer */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">

        <span className="whitespace-nowrap">
          Number of Categories: 7
        </span>
      </div>
    </section>
  );
}
