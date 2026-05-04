const recommendations = [
  "Continue posting educational content about claims operations and BPO support.",
  "Use more conference/event content around PLRB to increase U.S. insurance visibility.",
  "Create more carousel/document posts because they are strong for B2B LinkedIn.",
  "Add clearer CTAs such as “Book a meeting”, “Learn more”, or “Visit our website”.",
];

export function Recommendations() {
  return (
    <section className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl">
      <p className="text-sm text-slate-400">Next Steps</p>
      <h2 className="mt-2 text-2xl font-bold">Strategic Recommendations</h2>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {recommendations.map((item) => (
          <div key={item} className="rounded-xl bg-[#081827] p-4 text-slate-300">
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}