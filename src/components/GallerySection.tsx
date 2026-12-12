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
  onOpen,
}: {
  post: InstagramPost;
  index: number;
  featured?: boolean;
  onOpen: () => void;
}) {
  const { Icon, label } = KIND_META[post.kind];

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      aria-label={`Open gallery ${label.toLowerCase()}: ${post.caption}`}
      className={`group relative isolate block h-full w-full overflow-hidden rounded-[1.5rem] border-2 border-[var(--ink)] bg-[var(--bg-elev)] text-left shadow-[5px_5px_0_var(--ink)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_var(--ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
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
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B2463]/90 via-[#0B2463]/20 to-black/10"
        aria-hidden="true"
      />

      {/* Top row */}
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 sm:p-4">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B2463] bg-[var(--sun)] px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#0B2463]">
          <Icon className="h-3 w-3" />
          {label}
        </span>
        <span className="font-word text-[11px] tabular-nums tracking-[0.06em] text-[var(--sun)]">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Bottom content */}
      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
        <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-[var(--mint)]">
          {post.tag}
        </p>

        {featured ? (
          <p className="mt-2 max-w-[46ch] text-[13px] leading-[1.65] text-[#F7F1E3]/95 sm:text-[14.5px]">
            {post.caption}
          </p>
        ) : (
          <p className="mt-1.5 hidden text-[12px] leading-[1.55] text-[#F7F1E3]/90 line-clamp-2 group-hover:block">
            {post.caption}
          </p>
        )}

        <div className="mt-2.5 flex items-center gap-3.5 font-mono text-[11px] font-medium text-[#F7F1E3]/80">
          {post.likes ? (
            <>
              <span className="inline-flex items-center gap-1.5">
                <Heart className="h-3.5 w-3.5 text-[var(--coral)]" />
                {post.likes}
              </span>
              {post.comments && (
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle className="h-3.5 w-3.5 text-[var(--sun)]" />
                  {post.comments}
                </span>
              )}
            </>
          ) : (
            <span className="text-[10px] uppercase tracking-[0.14em] text-[#F7F1E3]/75">
              {post.date}
            </span>
          )}
          <span className="ml-auto hidden items-center gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--sun)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:inline-flex">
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
    <div className="relative mb-6 overflow-hidden rounded-[1.75rem] border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-4 shadow-[5px_5px_0_var(--ink)] sm:p-5">
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="flex items-center gap-4">
          <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl border-2 border-[#0B2463] bg-[#1B5FD0] text-[#F7F1E3] shadow-[3px_3px_0_#0B2463] sm:h-16 sm:w-16">
            <span className="font-word text-[26px] leading-none sm:text-[30px]">
              µ
            </span>
            <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full border-2 border-[#0B2463] bg-[var(--sun)] text-[#0B2463]">
              <Instagram className="h-2.5 w-2.5" />
            </span>
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[15px] font-bold tracking-[-0.01em] text-[var(--ink)]">
                mulearn.chn
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B2463] bg-[var(--mint)] px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#0B2463]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0B2463]" />
                Active
              </span>
            </div>
            <p className="mt-1 max-w-[440px] text-[12.5px] leading-[1.6] text-[var(--ink-muted)]">
              Campus snapshots, hackathon drops, learning circles and highlights from{" "}
              <span className="normal-case">µ</span>Learn CHN — all in one deck.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:justify-end">
          <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-soft)] p-1 sm:rounded-full">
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
                  className={`rounded-full px-3 py-1.5 text-[10.5px] font-bold transition-all duration-200 sm:px-3.5 sm:text-[11px] ${
                    active
                      ? "bg-[var(--sun)] text-[#0B2463] shadow-[2px_2px_0_#0B2463]"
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
            className="group inline-flex items-center gap-2 rounded-full border-2 border-[#0B2463] bg-[var(--coral)] px-5 py-2.5 text-[12.5px] font-bold text-white shadow-[3px_3px_0_#0B2463] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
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
      className="fixed inset-0 z-[130] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery ${label.toLowerCase()} by mulearn.chn`}
    >
      <div
        className="absolute inset-0 bg-[#0B2463]/80 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative grid max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[1.75rem] border-2 border-[#0B2463] bg-[var(--bg-elev)] shadow-[10px_10px_0_#0B2463] md:grid-cols-[1.12fr_0.88fr]"
      >
        <div className="relative aspect-square max-h-[42vh] w-full bg-[#071538] md:max-h-none md:aspect-auto">
          <Image
            src={post.image}
            alt={post.tag}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 55vw"
            priority
          />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#0B2463] bg-[var(--sun)] px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#0B2463]">
            <Icon className="h-3 w-3" />
            {label}
          </span>
        </div>

        <div className="flex max-h-[50vh] flex-col overflow-y-auto p-5 sm:p-6 md:max-h-[92vh]">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border-2 border-[#0B2463] bg-[#1B5FD0] text-[#F7F1E3]">
                <span className="font-word text-[18px] leading-none">
                  µ
                </span>
              </span>
              <div>
                <p className="text-[13px] font-bold text-[var(--ink)]">
                  mulearn.chn
                </p>
                <p className="font-mono text-[10.5px] text-[var(--ink-muted)]">
                  {post.date} &middot; Chengannur, Kerala
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close post"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:bg-[var(--coral)] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--coral)]">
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
              className={`inline-flex items-center gap-2 rounded-full border-2 border-[#0B2463] px-4 py-2 text-[11.5px] font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                liked
                  ? "bg-[var(--coral)] text-white"
                  : "bg-[var(--sun)] text-[#0B2463]"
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
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--bg)] px-4 py-2 text-[11.5px] font-bold text-[var(--ink)] transition-colors hover:bg-[var(--mint)] hover:text-[#0B2463]"
            >
              Open on Instagram
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {(post.likes || post.comments) && (
            <div className="mt-5 flex items-center gap-4 border-t-2 border-[var(--line)] pt-4 font-mono text-[11.5px] text-[var(--ink-muted)]">
              {post.likes && (
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="h-3.5 w-3.5 text-[var(--coral)]" />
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-word text-[12px] tabular-nums tracking-[0.1em] text-[var(--ink-muted)]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(posts.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Next post"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--ink)] bg-[var(--bg)] text-[var(--ink)] transition-colors hover:bg-[var(--sun)] hover:text-[#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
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
      className="mobile-section relative border-t-2 border-[var(--ink)] bg-[var(--bg-elev)]"
    >
      <div className="relative mx-auto w-full max-w-[1400px] px-4 py-14 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        {/* Header */}
        <div className="mb-10 grid items-start gap-6 sm:mb-12 lg:grid-cols-[0.46fr_0.54fr] lg:gap-16">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--coral)] px-3.5 py-1 text-white shadow-[2px_2px_0_var(--ink)]">
              <Camera className="h-3.5 w-3.5" />
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.18em]">
                Poolside Roll · Gallery &amp; Feed
              </p>
            </div>
            <h2 className="font-display text-[clamp(38px,5.2vw,68px)] font-black uppercase leading-[0.94] tracking-[-0.01em] text-[var(--ink)]">
              Proof of a chapter
              <br />
              in <span className="text-[var(--brand)]">motion.</span>
            </h2>
          </div>

          <div className="lg:pt-10">
            <p className="max-w-[600px] text-[15px] leading-[1.85] text-[var(--ink-muted)] sm:text-[17px]">
              Campus photography, hackathon weekends, workshop whiteboards, and highlights from{" "}
              <span className="normal-case">@mulearn.chn</span> — what the community looks like between sessions.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--ink)] shadow-[2px_2px_0_var(--ink)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--coral)]" />
                Tap any moment to expand
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B2463] bg-[var(--mint)] px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#0B2463] shadow-[2px_2px_0_#0B2463]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0B2463]" />
                Campus &amp; Instagram
              </span>
            </div>
          </div>
        </div>

        <ProfileStrip filter={filter} onFilterChange={handleFilterChange} />

        {/* Bento grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {featured && (
            <PostCard
              post={featured}
              index={0}
              featured
              onOpen={() => setActiveIndex(0)}
            />
          )}

          {rest.map((post, index) => (
            <PostCard
              key={post.id}
              post={post}
              index={index + 1}
              onOpen={() => setActiveIndex(index + 1)}
            />
          ))}

          <a
            href={chapter.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative col-span-2 flex flex-col justify-between overflow-hidden rounded-[1.5rem] border-2 border-[#0B2463] bg-[#1B5FD0] p-5 text-[#F7F1E3] shadow-[6px_6px_0_#0B2463] transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_#0B2463] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sun)] sm:p-6"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg, rgba(11,36,99,.45) 0 2px, transparent 2px 64px), repeating-linear-gradient(90deg, rgba(11,36,99,.45) 0 2px, transparent 2px 64px)",
              }}
              aria-hidden="true"
            />
            <div className="relative flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B2463] bg-[var(--sun)] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B2463]">
                <Instagram className="h-3 w-3" />
                @mulearn.chn
              </span>
              <ArrowUpRight className="h-6 w-6 text-[var(--sun)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>

            <div className="relative mt-8">
              <p className="font-display text-[clamp(30px,3.6vw,44px)] font-black uppercase leading-[0.95] text-[#F7F1E3]">
                Follow the feed.
              </p>
              <p className="mt-2.5 max-w-[38ch] text-[13px] leading-[1.65] text-[#F7F1E3]/85">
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
