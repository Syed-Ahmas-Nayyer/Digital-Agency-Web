import Link from "next/link";
import { blogPosts } from "@/lib/content";

export default function BlogPreview() {
  return (
    <section className="section-space">
      <div className="container-main">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="heading-lg">Insights From Our Growth Desk</h2>
          <Link href="/blog" className="text-sm font-semibold text-[var(--color-teal)]">
            View all articles
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <article key={post.title} className="card overflow-hidden">
              <div className="h-40 bg-gradient-to-br from-slate-100 to-slate-200" />
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-500">{post.date}</p>
                <h3 className="mt-2 font-display text-xl">{post.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
