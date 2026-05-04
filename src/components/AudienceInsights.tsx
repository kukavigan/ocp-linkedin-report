export function AudienceInsights() {
  return (
    <section className="mt-6 grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl">
        <p className="text-sm text-slate-400">Audience Quality</p>
        <h2 className="mt-2 text-2xl font-bold">Top Visitor Industries</h2>

        <div className="mt-6 space-y-4">
          <Insight label="Insurance" value="35.6%" />
          <Insight label="IT Services and IT Consulting" value="13.3%" />
          <Insight label="Technology, Information and Internet" value="11.1%" />
          <Insight label="Software Development" value="8.9%" />
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl">
        <p className="text-sm text-slate-400">Follower Geography</p>
        <h2 className="mt-2 text-2xl font-bold">Top Locations</h2>

        <div className="mt-6 space-y-4">
          <Insight label="Pristina District, Kosovo" value="16.6%" />
          <Insight label="Dallas-Fort Worth Metroplex" value="11.3%" />
          <Insight label="New York City Metropolitan Area" value="8.6%" />
          <Insight label="Greater Washington DC Area" value="7.0%" />
        </div>
      </div>
    </section>
  );
}

function Insight({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="text-slate-300">{label}</span>
        <span className="font-semibold text-cyan-300">{value}</span>
      </div>
      <div className="h-2 rounded-full bg-white/10">
        <div
          className="h-2 rounded-full bg-cyan-300"
          style={{ width: value }}
        />
      </div>
    </div>
  );
}