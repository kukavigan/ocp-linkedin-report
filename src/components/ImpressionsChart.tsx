import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { impressionsTrend } from "../data/linkedinReportData";

export function ImpressionsChart() {
  return (
    <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-xl">
      <div className="mb-6">
        <p className="text-sm text-slate-400">Performance Trend</p>
        <h2 className="mt-2 text-2xl font-bold">Impressions Over Time</h2>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={impressionsTrend}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
            <XAxis dataKey="date" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="impressions"
              stroke="#22d3ee"
              fill="#22d3ee"
              fillOpacity={0.18}
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-4 text-sm text-slate-500">
        Trend visualization based on the reporting period: 19 February 2026 to 25 March 2026.
        </p>
    </section>
  );
}