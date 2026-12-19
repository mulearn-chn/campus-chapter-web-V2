"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Camera, ChevronLeft, ChevronRight, Expand, Instagram, Plus, X } from "lucide-react";
import Image from "@/components/ChapterImage";
import { chapter, instagramPosts, type InstagramPost } from "@/lib/data";

const posts = instagramPosts.filter(post => post.category === "campus");
const LIGHTBOX_SIZES = "(max-width: 767px) 94vw, (max-width: 1100px) 55vw, 580px";

function Lightbox({ posts, index, onClose, onStep }: {
  posts: InstagramPost[];
  index: number;
  onClose: () => void;
  onStep: (offset: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const post = posts[index];
  const prevPost = posts[(index - 1 + posts.length) % posts.length];
  const nextPost = posts[(index + 1) % posts.length];
  const neighbors = prevPost.id === nextPost.id
    ? [prevPost]
    : [prevPost, nextPost].filter(item => item.id !== post.id);

  useEffect(() => {
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <dialog ref={ref} aria-label="Chapter gallery" onCancel={e => { e.preventDefault(); onClose(); }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      onKeyDown={e => {
        if (e.key === "ArrowRight") onStep(1);
        if (e.key === "ArrowLeft") onStep(-1);
      }}
      className="m-auto max-h-[92dvh] w-[94vw] max-w-5xl overflow-y-auto overscroll-contain rounded-3xl border-2 border-[var(--navy)] bg-[var(--bg-elev)] text-[var(--navy)] shadow-[6px_6px_0_var(--navy)] backdrop:bg-[#071538]/85">
      <div className="grid md:grid-cols-[1.3fr_1fr]">
        <div className="relative h-[min(52dvh,95vw)] touch-pan-y touch-pinch-zoom bg-[#071538] md:h-auto md:min-h-[min(66dvh,600px)]"
          onTouchStart={e => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
          onTouchEnd={e => {
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current.x;
            const dy = e.changedTouches[0].clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(dx) > Math.max(44, 1.5 * Math.abs(dy))) onStep(dx < 0 ? 1 : -1);
          }}>
          {post.thumbnail && <Image src={post.thumbnail} alt="" fill loading="eager" className="object-contain" />}
          <Image key={post.id} src={post.image} alt={post.tag} fill loading="eager"
            sizes={LIGHTBOX_SIZES} className="object-contain" />
          {neighbors.map(item => (
            <Image key={`preload-${item.id}`} src={item.image} alt="" aria-hidden="true" fill loading="eager"
              sizes={LIGHTBOX_SIZES} className="pointer-events-none invisible object-contain" />
          ))}
          <button type="button" onClick={onClose} aria-label="Close post"
            className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--navy)] bg-[var(--cream)] hover:bg-[var(--sun)]">
            <X size={18} />
          </button>
        </div>
        <div className="flex flex-col gap-4 p-4 sm:p-7">
          <div className="flex items-center justify-between md:order-last md:mt-auto">
            <button type="button" aria-label="Previous post" onClick={() => onStep(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--navy)] hover:bg-[var(--sun)]">
              <ChevronLeft size={20} />
            </button>
            <span className="font-mono text-sm tabular-nums">{index + 1} / {posts.length}</span>
            <button type="button" aria-label="Next post" onClick={() => onStep(1)}
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--navy)] hover:bg-[var(--sun)]">
              <ChevronRight size={20} />
            </button>
          </div>
          <div aria-live="polite">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--brand)]">{post.date}</p>
            <h3 className="my-2 font-display text-3xl font-black uppercase">{post.tag}</h3>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">{post.caption}</p>
          </div>
          <a href={chapter.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline">
            <Instagram size={17} /> @mulearn.chn <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </dialog>
  );
}

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [preloadThumbs, setPreloadThumbs] = useState(false);
  const [warmedIds, setWarmedIds] = useState<string[]>([]);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const photo = posts[index];
  const step = (delta: number) => setIndex(i => (i + delta + posts.length) % posts.length);
  const number = (i: number) => String(i).padStart(2, "0");
  const warmFull = (id: string) => setWarmedIds(prev => (prev.includes(id) ? prev : [...prev, id]));

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const preloaded: HTMLImageElement[] = [];
    const triggerPreload = () => {
      setPreloadThumbs(true);
      const seen = new Set<string>();
      for (const item of posts) {
        const src = item.thumbnail;
        if (!src || seen.has(src)) continue;
        seen.add(src);
        const img = new window.Image();
        img.src = src;
        img.decode?.().catch(() => {});
        preloaded.push(img);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 600) {
          observer.disconnect();
          triggerPreload();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      preloaded.length = 0;
    };
  }, []);

  return (
    <section ref={sectionRef} id="gallery" aria-label="Campus photo album" className="mobile-section album border-t-2 border-[var(--navy)]">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 lg:mb-10">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-[var(--ink)] bg-[var(--coral)] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[.16em] shadow-[2px_2px_0_var(--ink)]">
              <Camera size={16} /> Gallery
            </p>
            <h2 className="font-display text-[clamp(42px,5.5vw,76px)] font-black uppercase leading-[.96]">
              Life at <span className="text-[var(--brand)]">CHN.</span>
            </h2>
          </div>
          <a href={chapter.instagramUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:underline">
            <Instagram className="text-[#CE2574]" size={20} /> @mulearn.chn <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[1.65fr_1fr] lg:gap-12"
          onKeyDown={e => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}>
          <div className="album-print relative rounded-2xl border-2 border-[var(--ink)] bg-[var(--bg-elev)] p-2 sm:p-4">
            <button type="button" onClick={() => setExpanded(true)}
              onPointerEnter={() => warmFull(photo.id)}
              onFocus={() => warmFull(photo.id)}
              aria-label={`Enlarge photo, ${photo.tag}`}
              onTouchStart={e => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
              onTouchEnd={e => {
                if (!touch.current) return;
                const dx = e.changedTouches[0].clientX - touch.current.x;
                const dy = e.changedTouches[0].clientY - touch.current.y;
                touch.current = null;
                if (Math.abs(dx) > Math.max(44, 1.5 * Math.abs(dy))) step(dx < 0 ? 1 : -1);
              }}
              className="group relative block aspect-[4/3] w-full touch-pan-y touch-pinch-zoom overflow-hidden rounded-lg bg-[var(--navy)] sm:aspect-[3/2]">
              <span className="album-main-media absolute inset-0 block">
                {posts.map((item, i) => {
                  const active = i === index;
                  return (
                    <Image key={item.id} src={item.thumbnail ?? item.image}
                      alt={active ? item.tag : ""} aria-hidden={!active} fill
                      loading={preloadThumbs ? "eager" : "lazy"}
                      sizes="(max-width: 1023px) 94vw, 720px"
                      className={`object-contain transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${active ? "opacity-100" : "opacity-0"}`} />
                  );
                })}
              </span>
              {posts.filter(item => warmedIds.includes(item.id)).map(item => (
                <Image key={`warm-${item.id}`} src={item.image} alt="" aria-hidden="true" fill loading="eager"
                  sizes={LIGHTBOX_SIZES} className="pointer-events-none invisible object-contain" />
              ))}
              <span className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--navy)] bg-[var(--cream)] transition-colors group-hover:bg-[var(--sun)]">
                <Expand size={18} />
              </span>
            </button>
            <div className="flex items-center justify-between gap-2 px-1 pb-1 pt-3 sm:pt-4">
              <div aria-live="polite" aria-atomic="true">
                <span className="font-mono text-[11px] font-bold tracking-widest text-[var(--brand)]">{number(index + 1)} / {number(posts.length)}</span>
                <h3 className="font-display text-[clamp(22px,3vw,36px)] font-black uppercase leading-tight">{photo.tag}</h3>
              </div>
              <div className="flex gap-2">
                {[-1, 1].map(delta => (
                  <button key={delta} type="button" aria-label={delta < 0 ? "Previous photo" : "Next photo"} onClick={() => step(delta)}
                    className="grid h-11 w-11 place-items-center rounded-full border-2 border-[var(--navy)] bg-[var(--sun)] shadow-[2px_2px_0_var(--navy)] hover:bg-[var(--mint)]">
                    {delta < 0 ? <ChevronLeft /> : <ChevronRight />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div role="group" aria-label="Choose a photo" className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-2 lg:gap-4">
              {posts.map((item, i) => (
                <button key={item.id} type="button" aria-label={`Show photo ${i + 1}, ${item.tag}`}
                  aria-pressed={index === i} onClick={() => setIndex(i)}
                  className="album-thumb relative aspect-[4/3] overflow-hidden rounded-xl border-2 border-[var(--navy)] bg-[var(--bg-elev)] p-1 lg:aspect-[3/2] lg:p-1.5">
                  <span className="relative block h-full w-full overflow-hidden rounded-md">
                    <Image src={item.thumbnail ?? item.image} alt="" fill loading={preloadThumbs ? "eager" : "lazy"} sizes="(max-width: 639px) 30vw, 220px" className="object-cover" />
                  </span>
                  <span className="absolute bottom-1 left-1 rounded-tr-md bg-[var(--navy)] px-1.5 py-0.5 font-mono text-[10px] text-white">{number(i + 1)}</span>
                </button>
              ))}
            </div>
            <button type="button" disabled className="mt-5 flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[var(--ink-muted)]/40 bg-[var(--bg-elev)] text-sm font-bold text-[var(--ink-muted)]">
              <Plus size={16} /> Add photos <span className="font-mono text-[10px] uppercase">Coming soon</span>
            </button>
          </div>
        </div>
      </div>
      {expanded && <Lightbox posts={posts} index={index} onClose={() => setExpanded(false)} onStep={step} />}
    </section>
  );
}
