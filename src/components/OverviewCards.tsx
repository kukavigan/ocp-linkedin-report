import {
  Eye,
  Heart,
  MessageCircle,
  Repeat2,
  UserPlus,
  MousePointerClick,
} from "lucide-react";

import { overviewMetrics } from "../data/linkedinReportData";

const cards = [
  {
    label: "Total Impressions",
    value: overviewMetrics.impressions,
    helper: "Total content reach",
    icon: Eye,
  },
  {
    label: "Reactions",
    value: overviewMetrics.reactions,
    helper: "Audience responses",
    icon: Heart,
  },
  {
    label: "Comments",
    value: overviewMetrics.comments,
    helper: "Conversation activity",
    icon: MessageCircle,
  },
  {
    label: "Reposts",
    value: overviewMetrics.reposts,
    helper: "Content shared forward",
    icon: Repeat2,
  },
  {
    label: "New Followers",
    value: overviewMetrics.newFollowers,
    helper: "Audience growth",
    icon: UserPlus,
  },
  {
    label: "Page Views",
    value: overviewMetrics.pageViews,
    helper: "Company page visits",
    icon: MousePointerClick,
  },
];

export function OverviewCards() {
  return (
    <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.label}
            className="group rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-cyan-300/[0.07]"
          >
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-300 ring-1 ring-cyan-300/20">
              <Icon size={22} />
            </div>

            <p className="text-sm font-medium text-slate-400">{card.label}</p>

            <h3 className="mt-3 text-4xl font-extrabold tracking-tight">
              {card.value.toLocaleString()}
            </h3>

            <p className="mt-3 text-sm text-slate-500">{card.helper}</p>
          </div>
        );
      })}
    </section>
  );
}