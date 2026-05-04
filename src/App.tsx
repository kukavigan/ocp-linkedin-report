import { AudienceInsights } from "./components/AudienceInsights";
import { ExecutiveSummary } from "./components/ExecutiveSummary";
import { ImpressionsChart } from "./components/ImpressionsChart";
import { OverviewCards } from "./components/OverviewCards";
import { Recommendations } from "./components/Recommendations";
import { TopPosts } from "./components/TopPosts";
import { FeaturedPosts } from "./components/FeaturedPosts";
import { Conclusion } from "./components/Conclusion";
import { CampaignAudience } from "./components/CampaignAudience";

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#06111f] text-white">
      <section className="relative mx-auto max-w-7xl px-6 py-10">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute left-0 top-48 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
                On Call Prime
              </p>

              <h1 className="mt-5 max-w-4xl text-4xl font-extrabold tracking-tight md:text-6xl">
                LinkedIn Organic Performance Report
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300">
                Reporting period: 19 February 2026 to 25 March 2026
              </p>
            </div>

            <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-5 py-4">
              <p className="text-sm text-slate-300">Prepared for</p>
              <p className="mt-1 text-xl font-bold text-cyan-300">
                On Call Prime
              </p>
            </div>
          </div>
        </div>

        <ExecutiveSummary />
        <OverviewCards />
        <ImpressionsChart />
        <TopPosts />
        <CampaignAudience />
        <FeaturedPosts />
        <AudienceInsights />
        <Recommendations />
        <Conclusion />
      </section>
    </main>
  );
}

export default App;