import { ArrowRight } from "lucide-react";
import { posts, formatDate } from "../lib/blog";

export default function BlogSection() {
  const latest = posts.slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section id="blog" className="py-16 border-t border-white/5 bg-brand-navy scroll-mt-24" aria-labelledby="blog-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/10 text-brand-accent text-[10px] font-black uppercase tracking-[0.3em] mb-4">
              The NeuraFlow Blog
            </div>
            <h2 id="blog-heading" className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Field notes on{" "}
              <span className="bg-gradient-to-r from-brand-blue via-brand-gold to-brand-accent bg-clip-text text-transparent">
                growth infrastructure.
              </span>
            </h2>
          </div>
          <a
            href="/#/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-bold text-white/50 hover:text-white transition-colors"
          >
            All posts <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {latest.map((post) => (
            <a
              key={post.slug}
              href={`/#/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden hover:border-brand-accent/40 hover:bg-white/[0.04] transition-all duration-300"
            >
              {post.cover && (
                <div className="aspect-[16/9] overflow-hidden bg-black/30">
                  <img
                    src={post.cover}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="flex flex-col flex-1 p-6">
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-accent mb-3">
                  {formatDate(post.date)} · {post.readingMinutes} min read
                </p>
                <h3 className="text-lg font-bold text-white mb-2 leading-snug group-hover:text-brand-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed flex-1">{post.excerpt}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-white/60 group-hover:text-white transition-colors">
                  Read article <ArrowRight size={13} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
