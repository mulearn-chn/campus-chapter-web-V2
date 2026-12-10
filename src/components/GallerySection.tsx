"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  Instagram,
  Layers,
  MessageCircle,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { chapter, instagramPosts, type InstagramPost } from "@/lib/data";

const KIND_META: Record<
  InstagramPost["kind"],
  { label: string; Icon: typeof Play }
> = {
  reel: { label: "Reel", Icon: Play },
  carousel: { label: "Carousel", Icon: Layers },
  post: { label: "Photo", Icon: Camera },
};

type FilterTab = "all" | "campus" | "feed";

function PostCard({
  post,
  index,
  featured = false,
  reduceMotion = false,
  onOpen,
}: {
  post: InstagramPost;
  index: number;
  featured?: boolean;
  reduceMotion?: boolean;
  onOpen: () => void;
}) {
  const { Icon, label } = KIND_META[post.kind];

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={reduceMotion ? undefined : { once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      aria-label={`Open gallery ${label.toLowerCase()}: ${post.caption}`}
      className={`group relative isolate block h-full w-full overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--bg-soft)] text-left shadow-[var(--shadow)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[var(--line-strong)] hover:shadow-[0_22px_48px_rgba(46,133,254,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
        featured
          ? "col-span-2 aspect-[4/3] lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:h-full"
          : "aspect-square"
      }`}
    >
      <Image
        src={post.image}
        alt={post.tag}
        fill
        className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        sizes={
          featured
            ? "(max-width: 1024px) 100vw, 50vw"
            : "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        }
      />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/10"
        aria-hidden="true"
      />

      {/* Top row */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 sm:p-4">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
          <Icon className="h-3 w-3" />
          {label}
        </span>
        <span className="font-display text-[10px] font-semibold tabular-nums tracking-[0.1em] text-white/70">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Bottom content */}
      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
        <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#9cc7ff]">
          {post.tag}
        </p>

        {featured ? (
          <p className="mt-2 max-w-[46ch] text-[13px] leading-[1.65] text-white/90 sm:text-[14.5px]">
            {post.caption}
          </p>
        ) : (
          <p className="mt-1.5 hidden text-[12px] leading-[1.55] text-white/85 line-clamp-2 group-hover:block">
            {post.caption}
          </p>
        )}

        <div className="mt-2.5 flex items-center gap-3.5 text-[11px] font-medium text-white/75">
          {post.likes ? (
            <>
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5" />
                {post.likes}
              </span>
              {post.comments && (
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle className="h-3.5 w-3.5" />
                  {post.comments}
                </span>
              )}
            </>
          ) : (
            <span className="text-[10px] uppercase tracking-[0.14em] text-white/65">
              {post.date}
            </span>
          )}
          <span className="ml-auto hidden items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:inline-flex">
            View
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function ProfileStrip({
  filter,
  onFilterChange,
}: {
  filter: FilterTab;
  onFilterChange: (next: FilterTab) => void;
}) {
  return (
    <div className="relative mb-4 overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--bg-elev)] p-4 shadow-[var(--shadow)] sm:p-5">
      <div
        className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(46,133,254,0.16),transparent_70%)] blur-2xl"
        aria-hidden="true"
      />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex items-center gap-4">
          <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[var(--brand)] text-white shadow-[0_10px_24px_rgba(46,133,254,0.26)] sm:h-16 sm:w-16">
            <span className="font-display text-[26px] font-semibold leading-none sm:text-[30px]">
              µ
            </span>
            <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full border-2 border-[var(--bg-elev)] bg-[var(--ink)] text-[var(--bg)]">
              <Instagram className="h-2.5 w-2.5" />
            </span>
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
                mulearn.chn
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-soft)] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--brand)]" />
                Active
              </span>
            </div>
            <p className="mt-1 max-w-[440px] text-[12.5px] leading-[1.6] text-[var(--ink-muted)]">
              Campus snapshots, hackathon drops, learning circles and highlights from{" "}
              <span className="normal-case">µ</span>Learn CHN — all in one gallery.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
          <div className="inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--bg-soft)] p-1">
            {(
              [
                { id: "all", label: "All" },
                { id: "campus", label: "Campus Photos" },
                { id: "feed", label: "Instagram Feed" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onFilterChange(tab.id)}
                  className={`min-h-11 rounded-full px-3 py-1.5 text-[11px] font-semibold transition-all duration-200 sm:min-h-0 ${
                    active
                      ? "bg-[var(--brand)] text-white shadow-sm"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <a
            href={chapter.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_8px_22px_rgba(46,133,254,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
          >
            <Instagram className="h-4 w-4" />
            Follow
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

function Lightbox({
  posts,
  activeIndex,
  onClose,
  onNavigate,
}: {
  posts: InstagramPost[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (direction: 1 | -1) => void;
}) {
  const [liked, setLiked] = useState(false);
  const post = posts[activeIndex];

  useEffect(() => {
    setLiked(false);
  }, [activeIndex]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate(1);
      if (event.key === "ArrowLeft") onNavigate(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNavigate]);

  const { Icon, label } = KIND_META[post.kind];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery ${label.toLowerCase()} by mulearn.chn`}
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-[var(--bg-elev)] shadow-[0_40px_120px_rgba(0,0,0,0.45)] md:grid-cols-[1.12fr_0.88fr]"
      >
        <div className="relative aspect-square max-h-[42vh] w-full bg-black md:max-h-none md:aspect-auto">
          <Image
            src={post.image}
            alt={post.tag}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 55vw"
            priority
          />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
            <Icon className="h-3 w-3" />
            {label}
          </span>
        </div>

        <div className="flex max-h-[50vh] flex-col overflow-y-auto p-5 sm:p-6 md:max-h-[92vh]">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--brand)] text-white">
                <span className="font-display text-[18px] font-semibold leading-none">
                  µ
                </span>
              </span>
              <div>
                <p className="text-[13px] font-semibold text-[var(--ink)]">
                  mulearn.chn
                </p>
                <p className="text-[10.5px] text-[var(--ink-muted)]">
                  {post.date} &middot; Chengannur, Kerala
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close post"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--ink-muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
            {post.tag}
          </p>
          <p className="mt-2 text-[13.5px] leading-[1.8] text-[var(--ink-muted)]">
            {post.caption}
          </p>

          <div className="mt-5 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLiked((value) => !value)}
              aria-pressed={liked}
              aria-label={liked ? "Unlike photo" : "Like photo"}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11.5px] font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                liked
                  ? "border-[rgba(46,133,254,0.35)] bg-[var(--brand-soft)] text-[var(--brand)]"
                  : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--line-strong)]"
              }`}
            >
              <Heart
                className={`h-4 w-4 transition-transform duration-300 ${
                  liked ? "scale-110 fill-current" : ""
                }`}
              />
              {liked ? "Liked" : "Like"}
            </button>
            <a
              href={chapter.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3.5 py-2 text-[11.5px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--brand)]"
            >
              Open on Instagram
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {(post.likes || post.comments) && (
            <div className="mt-5 flex items-center gap-4 border-t border-[var(--line)] pt-4 text-[11.5px] text-[var(--ink-muted)]">
              {post.likes && (
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="h-3.5 w-3.5 text-[var(--brand)]" />
                  {post.likes} likes
                </span>
              )}
              {post.comments && (
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle className="h-3.5 w-3.5 text-[var(--brand)]" />
                  {post.comments} comments
                </span>
              )}
            </div>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Previous post"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-display text-[11px] font-semibold tabular-nums tracking-[0.1em] text-[var(--ink-muted)]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(posts.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Next post"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function GallerySection() {
  const [filter, setFilter] = useState<FilterTab>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const items =
    filter === "all"
      ? instagramPosts
      : instagramPosts.filter((item) => item.category === filter);

  const [featured, ...rest] = items;

  const navigate = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((current) => {
        if (current === null || items.length === 0) return current;
        return (current + direction + items.length) % items.length;
      });
    },
    [items.length]
  );

  const handleFilterChange = (next: FilterTab) => {
    setActiveIndex(null);
    setFilter(next);
  };

  return (
    <section
      id="gallery"
      className="mobile-section relative border-t border-[var(--line)] bg-[var(--bg)]"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(46,133,254,0.08),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        {/* Header */}
        <div className="mb-10 grid items-start gap-6 sm:mb-12 lg:grid-cols-[0.46fr_0.54fr] lg:gap-16">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-8 bg-[var(--brand)]" aria-hidden="true" />
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--brand)]">
                <Camera className="h-3.5 w-3.5" />
                Gallery &amp; Feed
              </p>
            </div>
            <h2 className="font-display text-[clamp(32px,4.6vw,58px)] leading-[1.03] tracking-[-0.03em] text-[var(--ink)]">
              Proof of a chapter
              <br />
              in <span className="text-[var(--brand)]">motion.</span>
            </h2>
          </div>

          <div className="lg:pt-10">
            <p className="max-w-[600px] text-[15px] leading-[1.9] text-[var(--ink-muted)] sm:text-[17px]">
              Campus photography, hackathon weekends, workshop whiteboards, and highlights from{" "}
              <span className="normal-case">@mulearn.chn</span> — what the community looks like between sessions.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 py-2 text-[11px] font-medium text-[var(--ink-muted)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--brand)]" />
                Tap any moment to expand
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg-elev)] px-3.5 py-2 text-[11px] font-medium text-[var(--ink-muted)]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--brand)]" />
                Campus &amp; Instagram
              </span>
            </div>
          </div>
        </div>

        <ProfileStrip filter={filter} onFilterChange={handleFilterChange} />

        {/* Bento grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {featured && (
            <PostCard
              post={featured}
              index={0}
              featured
              reduceMotion={isMobile}
              onOpen={() => setActiveIndex(0)}
            />
          )}

          {rest.map((post, index) => (
            <PostCard
              key={post.id}
              post={post}
              index={index + 1}
              reduceMotion={isMobile}
              onOpen={() => setActiveIndex(index + 1)}
            />
          ))}

          <a
            href={chapter.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative col-span-2 flex flex-col justify-between overflow-hidden rounded-[1.5rem] border border-[var(--brand)] bg-[var(--brand)] p-5 text-white shadow-[0_14px_34px_rgba(46,133,254,0.24)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(46,133,254,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] sm:p-6"
          >
            <span
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border-[24px] border-white/10"
              aria-hidden="true"
            />
            <div className="relative flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] backdrop-blur-sm">
                <Instagram className="h-3 w-3" />
                @mulearn.chn
              </span>
              <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>

            <div className="relative mt-8">
              <p className="font-display text-[clamp(22px,2.6vw,30px)] font-semibold leading-[1.1] tracking-[-0.02em]">
                Follow the feed.
              </p>
              <p className="mt-2 max-w-[38ch] text-[12.5px] leading-[1.65] text-white/80">
                Every session, every win, every campus build that made it to demo day — posted as it happens.
              </p>
            </div>
          </a>
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && items[activeIndex] && (
          <Lightbox
            posts={items}
            activeIndex={activeIndex}
            onClose={() => setActiveIndex(null)}
            onNavigate={navigate}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
