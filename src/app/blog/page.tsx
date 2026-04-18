import type { Metadata } from "next";
import { blogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Growth marketing guides and playbooks from Supreme Tech Systems.",
};

export default function BlogPage() {
  return (
    <section className="section-space">
      <div className="container-main">
        <h1 className="heading-xl">Supreme Tech Systems Blog</h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Actionable insights on SEO, paid media, growth strategy, and conversion optimization.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.title} className="card overflow-hidden">
              <div className="h-44 bg-gradient-to-br from-slate-100 to-slate-200" />
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-500">{post.date}</p>
                <h2 className="mt-2 font-display text-2xl">{post.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
