import post1 from "../assets/post1.png";
import post2 from "../assets/post2.png";
import post3 from "../assets/post3.png";

const posts = [
  { image: post1, title: "Boosted PLRB 2026 Team Post", tag: "BOOSTED" },
  { image: post2, title: "PLRB 2026 Attendance Announcement", tag: "Event" },
  { image: post3, title: "ISO & Data Security Post", tag: "Trust" },
];

export function FeaturedPosts() {
  return (
    <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-xl">
      <p className="text-sm text-slate-400">Creative Showcase</p>
      <h2 className="mt-2 text-2xl font-bold">Featured LinkedIn Posts</h2>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.title}
            className="overflow-hidden rounded-3xl border border-white/10 bg-[#081827]"
          >
            <img
              src={post.image}
              alt={post.title}
              className="h-80 w-full object-cover object-top"
            />

            <div className="p-4">
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">
                {post.tag}
              </span>

              <h3 className="mt-3 font-bold">{post.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}