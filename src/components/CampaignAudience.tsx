export function CampaignAudience() {
  return (
    <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-xl">
      <p className="text-sm text-slate-400">Paid Campaign Strategy</p>

      <h2 className="mt-2 text-2xl font-bold">
        Boosted Campaign Audience Targeting
      </h2>

      <p className="mt-4 max-w-4xl leading-7 text-slate-300">
        The sponsored LinkedIn campaign was strategically targeted toward
        insurance and claims professionals connected to the PLRB 2026 Claims
        Conference ecosystem and the broader U.S. property insurance industry.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#081827] p-5">
          <h3 className="text-lg font-bold">Target Locations</h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "National Harbor, Maryland",
              "Washington DC",
              "Alexandria, Virginia",
              "Arlington, Virginia",
              "Bethesda, Maryland",
              "Silver Spring, Maryland",
              "Fairfax, Virginia",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full bg-cyan-300/10 px-3 py-2 text-sm text-cyan-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#081827] p-5">
          <h3 className="text-lg font-bold">Target Industries</h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Insurance",
              "Claims Operations",
              "Property Insurance",
              "Insurance Services",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full bg-emerald-400/10 px-3 py-2 text-sm text-emerald-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#081827] p-5">
          <h3 className="text-lg font-bold">Target Job Titles</h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Claims Director",
              "Vice President Claims",
              "Claims Manager",
              "Claims Operations Manager",
              "Head of Insurance",
              "Property Claims Adjuster",
              "Claims Supervisor",
              "Senior Claims Examiner",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full bg-white/10 px-3 py-2 text-sm text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#081827] p-5 md:col-span-2">
  <h3 className="text-lg font-bold">
    Target Company Names
  </h3>

  <p className="mt-2 text-sm text-slate-400">
    Based on current or past jobs.
  </p>

  <div className="mt-4 flex flex-wrap gap-2">
    {[
      "Administrative Strategies",
      "Alacrity Solutions",
      "Aspen Claims Service",
      "Claim Assist Solutions",
      "ClaimsPro LP",
      "Compass Adjusting Services",
      "Copper Claims Services",
      "Crawford & Company",
      "David Morse & Associates",
      "Eberl Claims Service",
      "Elevate Claims Solutions",
      "HCI Group, Inc.",
      "Hancock Claims Consultants",
      "RVCS",
      "Sedgwick",
      "SWA Claims Management",
      "Team One Insurance",
      "TheBest Claims Solution",
      "Tracker Claims Services",
      "TSI Adjuster Inc",
      "United Claims Service",
      "Wardlaw Claims Service",
      "Xceedance",
    ].map((item) => (
      <span
        key={item}
        className="rounded-full bg-cyan-300/10 px-3 py-2 text-sm text-cyan-300"
      >
        {item}
      </span>
    ))}
  </div>
</div>

        <div className="rounded-2xl border border-white/10 bg-[#081827] p-5">
          <h3 className="text-lg font-bold">Strategic Objective</h3>

          <div className="mt-4 space-y-3">
            {[
              "Increase conference visibility",
              "Reach U.S. insurance decision-makers",
              "Build authority in claims operations",
              "Expand On Call Prime brand awareness",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl bg-white/[0.04] px-3 py-3 text-sm text-slate-300"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}