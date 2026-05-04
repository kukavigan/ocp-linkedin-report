import { topPosts } from "../data/linkedinReportData";

export function TopPosts() {
  return (
    <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-xl">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm text-slate-400">Post Performance</p>
          <h2 className="mt-2 text-2xl font-bold">Top Performing Posts</h2>
        </div>

        <p className="max-w-md text-sm text-slate-400">
          Ranked by visibility, clicks, and engagement signals from the reporting period.
        </p>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {topPosts.map((post, index) => (
          <article
            key={post.title}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#081827] p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-300/10 blur-2xl transition group-hover:bg-cyan-300/20" />

            <div className="relative">
              <div className="mb-5 flex items-center justify-between">
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                  Rank #{index + 1}
                </span>

                <div className="flex items-center gap-2">
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                        {post.type}
                    </span>

                    {post.boosted && (
                    <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                        BOOSTED
                    </span>
                    )}
                </div>
              </div>

              <h3 className="min-h-24 text-lg font-bold leading-snug">
                {post.title}
              </h3>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Metric label="Impressions" value={post.impressions.toLocaleString()} />
                <Metric label="Clicks" value={post.clicks.toString()} />
                <Metric label="CTR" value={`${post.ctr}%`} />
                <Metric label="Reactions" value={post.reactions.toString()} />
              </div>

              <div className="mt-5 rounded-2xl bg-white/[0.04] p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  Insight
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                    {post.insight}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/[0.04] p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 font-bold text-white">{value}</p>
    </div>
  );
}