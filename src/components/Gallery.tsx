"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, gallery, type GalleryItem } from "@/lib/data";
import { SectionHeading } from "./Reveal";

const tints = [
  "from-[#a3d65c]/35 to-[#3cc7a0]/10",
  "from-[#3cc7a0]/35 to-[#19b5ee]/10",
  "from-[#19b5ee]/35 to-[#a3d65c]/10",
];

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
// Shape of the tile in the grid (very wide or very tall photos are cropped a little)
const tileRatio = (i: GalleryItem) =>
  i.width && i.height ? clamp(i.width / i.height, 0.6, 2.4) : i.tall ? 3 / 4 : 4 / 3;
// Shape of the photo when opened full size
const fullRatio = (i: GalleryItem) => (i.width && i.height ? i.width / i.height : 16 / 9);

function Tile({ item, index }: { item: GalleryItem; index: number }) {
  return (
    <div className="relative w-full overflow-hidden bg-card" style={{ aspectRatio: tileRatio(item) }}>
      {item.src ? (
        <Image
          src={item.src}
          alt={item.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-110"
          style={{ objectPosition: item.focus ?? "center" }}
        />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${tints[index % 3]} transition duration-700 group-hover:scale-110`}>
          <span className="absolute inset-0 flex items-center justify-center font-serif text-sm uppercase tracking-[0.3em] text-white/30">
            Photo coming soon
          </span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 from-0% via-black/50 via-30% to-transparent to-65% transition group-hover:opacity-100" />
      {item.type === "video" && (
        <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 backdrop-blur">
          <svg viewBox="0 0 24 24" className="h-4 w-4 translate-x-px fill-white" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
          <span className="sr-only">Video</span>
        </span>
      )}
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-serif text-xl">{item.title}</h3>
      </div>
    </div>
  );
}

const PAGE_SIZE = 12;

function interleave<T extends { category: string }>(list: T[]): T[] {
  const groups = new Map<string, T[]>();
  for (const g of list) groups.set(g.category, [...(groups.get(g.category) ?? []), g]);
  const queues = [...groups.values()];
  const out: T[] = [];
  for (let i = 0; out.length < list.length; i++) for (const q of queues) if (q[i]) out.push(q[i]);
  return out;
}

export function Gallery() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [openId, setOpenId] = useState<number | null>(null);

  const [limit, setLimit] = useState(PAGE_SIZE);

  // "All" mixes the four services (one from each in turn) so the first photos show variety.
  const filtered = gallery.filter((g) => active === "All" || g.category === active);
  const all = active === "All" ? interleave(filtered) : filtered;
  const items = all.slice(0, limit);
  const current = gallery.find((g) => g.id === openId) ?? null;

  const close = useCallback(() => setOpenId(null), []);

  useEffect(() => {
    if (!current) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [current, close]);

  return (
    <section id="work" className="bg-surface pb-14 pt-24 sm:pb-16 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Our work"
          title="Events we are proud of"
          text="A look at some of the celebrations, launches and activations we have delivered."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Filter work by category">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => {
                setActive(c);
                setLimit(PAGE_SIZE);
              }}
              className={`rounded-full px-5 py-2 text-sm transition ${
                active === c ? "bg-brand font-semibold text-black" : "border border-line text-white/70 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => (
              <motion.button
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setOpenId(item.id)}
                className="group mb-5 block w-full overflow-hidden rounded-2xl border border-line text-left break-inside-avoid"
                aria-label={`Open ${item.title}`}
              >
                <Tile item={item} index={i} />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {all.length > items.length && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setLimit((l) => l + PAGE_SIZE)}
              className="border-brand rounded-full px-8 py-3.5 font-semibold text-white transition hover:scale-[1.03]"
            >
              View more
            </button>
            <p className="mt-3 text-xs text-white/40">
              Showing {items.length} of {all.length}
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <button
              onClick={close}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-line text-2xl"
              aria-label="Close"
            >
              ×
            </button>
            <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <div
                className="relative mx-auto overflow-hidden rounded-2xl border border-line bg-card"
                style={{ aspectRatio: fullRatio(current), width: `min(100%, calc(76vh * ${fullRatio(current)}))` }}
              >
                {current.type === "video" && current.video ? (
                  current.video.includes("youtube") || current.video.includes("vimeo") ? (
                    <iframe
                      src={current.video}
                      title={current.title}
                      className="absolute inset-0 h-full w-full"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video src={current.video} controls autoPlay playsInline className="absolute inset-0 h-full w-full" />
                  )
                ) : current.src ? (
                  <Image src={current.src} alt={current.title} fill sizes="(min-width: 1024px) 70vw, 100vw" className="object-contain" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#a3d65c]/25 via-[#3cc7a0]/15 to-[#19b5ee]/25 text-white/40">
                    Add this event&apos;s photo or video in <code className="mx-1">src/lib/data.ts</code>
                  </div>
                )}
              </div>
              <h3 className="mt-4 font-serif text-3xl">{current.title}</h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
