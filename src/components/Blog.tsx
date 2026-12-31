import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingChatWidget from "./FloatingChatWidget";
import { posts, getPost, formatDate } from "../lib/blog";

export default function Blog({ slug }: { slug?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem("nf-theme");
    const dark = saved !== "light";
    if (!dark) document.documentElement.classList.add("light");
    return dark;
  });

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("light", !next);
      localStorage.setItem("nf-theme", next ? "dark" : "light");
      return next;
    });
  };

  const openBooking = () => window.dispatchEvent(new CustomEvent("open-booking-modal"));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const post = slug ? getPost(slug) : undefined;

  useEffect(() => {
    const original = document.title;
    window.scrollTo(0, 0);
    document.title = post ? `${post.title} — NeuraFlow Blog` : "Blog — NeuraFlow";
    return () => { document.title = original; };
  }, [slug, post]);

  return (
    <div className="min-h-screen bg-brand-navy text-white overflow-x-hidden">
      <Navbar scrolled={scrolled} onBookingClick={openBooking} isDark={isDark} onToggleTheme={toggleTheme} />
      {slug ? <PostView slug={slug} /> : <PostList />}
      <Footer />
      <FloatingChatWidget />
    </div>
  );
}

function PostList() {
  return (
    <section className="relative pt-32 pb-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-accent/20 bg-brand-accent/10 text-brand-accent text-[10px] font-black uppercase tracking-[0.3em] mb-5">
            The NeuraFlow Blog
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight mb-4">
            Field notes on{" "}
            <span className="bg-gradient-to-r from-brand-blue via-brand-gold to-brand-accent bg-clip-text text-transparent">
              growth infrastructure.
            </span>
          </h1>
          <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">
            AI agents, automation systems and the playbooks we use to help founders buy back their time.
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-center text-white/40">No posts yet. Check back soon.</p>
        ) : (
          <div className="space-y-5">
            {posts.map((post) => (
              <a
                key={post.slug}
                href={`/#/blog/${post.slug}`}
                className="group flex flex-col sm:flex-row gap-5 rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-brand-accent/40 hover:bg-white/[0.04] transition-all duration-300"
              >
                {post.cover && (
                  <img
                    src={post.cover}
                    alt=""
                    loading="lazy"
                    className="w-full sm:w-56 aspect-[16/9] object-cover rounded-xl shrink-0"
                  />
                )}
                <div className="flex-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-accent mb-2">
                    {formatDate(post.date)} · {post.readingMinutes} min read
                  </p>
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-brand-accent transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-white/50 text-sm leading-relaxed">{post.excerpt}</p>
                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {post.tags.map((tag) => (
                        <span key={tag} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md bg-white/5 text-white/40">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function PostView({ slug }: { slug: string }) {
  const post = getPost(slug);

  if (!post) {
    return (
      <section className="pt-40 pb-24 px-6 text-center">
        <h1 className="text-3xl font-display font-bold text-white mb-4">Post not found</h1>
        <a href="/#/blog" className="text-brand-accent underline">Back to the blog</a>
      </section>
    );
  }

  const idx = posts.findIndex((p) => p.slug === slug);
  const newer = posts[idx - 1];
  const older = posts[idx + 1];

  return (
    <article className="pt-32 pb-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <a
          href="/#/blog"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-bold text-white/50 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={14} /> All posts
        </a>
        <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-brand-accent mb-4">
          {formatDate(post.date)} · {post.readingMinutes} min read · {post.author}
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-6">
          {post.title}
        </h1>
        {post.excerpt && <p className="text-lg text-white/60 leading-relaxed mb-8">{post.excerpt}</p>}
        {post.cover && (
          <img src={post.cover} alt="" className="w-full rounded-2xl border border-white/10 mb-10" />
        )}
        <div className="blog-prose" dangerouslySetInnerHTML={{ __html: post.html }} />

        <div className="mt-14 rounded-2xl border border-brand-blue/20 bg-gradient-to-br from-brand-blue/10 via-transparent to-brand-accent/10 p-8 text-center">
          <h3 className="text-2xl font-display font-bold text-white mb-3">Want this installed in your business?</h3>
          <p className="text-white/50 mb-6">We build the systems we write about.</p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-booking-modal"))}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-accent text-white font-black text-sm uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Book a Strategy Call
          </button>
        </div>

        {(newer || older) && (
          <nav className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {older ? (
              <a href={`/#/blog/${older.slug}`} className="rounded-xl border border-white/10 p-4 hover:border-brand-accent/40 transition-colors">
                <span className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-white/40 mb-1"><ArrowLeft size={12} /> Older</span>
                <span className="text-sm font-bold text-white">{older.title}</span>
              </a>
            ) : <span />}
            {newer && (
              <a href={`/#/blog/${newer.slug}`} className="rounded-xl border border-white/10 p-4 text-right hover:border-brand-accent/40 transition-colors">
                <span className="flex items-center justify-end gap-1 text-[10px] uppercase tracking-widest text-white/40 mb-1">Newer <ArrowRight size={12} /></span>
                <span className="text-sm font-bold text-white">{newer.title}</span>
              </a>
            )}
          </nav>
        )}
      </div>
    </article>
  );
}
