"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { heroSlides } from "@/lib/data";

const tints = [
  "from-[#a3d65c]/70 via-[#0b0f0e] to-[#19b5ee]/60",
  "from-[#19b5ee]/70 via-[#0b0f0e] to-[#3cc7a0]/60",
  "from-[#3cc7a0]/70 via-[#0b0f0e] to-[#a3d65c]/60",
  "from-[#19b5ee]/60 via-[#0b0f0e] to-[#a3d65c]/70",
];

export function HeroSlideshow({ interval = 5500 }: { interval?: number }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const count = heroSlides.length;

  useEffect(() => {
    if (count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), interval);
    return () => clearInterval(id);
  }, [count, interval]);

  const slide = heroSlides[index];

  return (
    <div className="absolute inset-0" aria-hidden={false}>
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: reduce ? 1 : 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.4 }, scale: { duration: interval / 1000 + 1.5, ease: "linear" } }}
        >
          {slide.src ? (
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div role="img" aria-label={slide.alt} className={`h-full w-full bg-gradient-to-br ${tints[index % tints.length]}`} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Light overlay: the photos stay bright; only the top (menu) and bottom (text) get a soft shade */}
      <div className="pointer-events-none absolute inset-0 bg-black/15" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black via-black/60 to-transparent" />

      {count > 1 && (
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {heroSlides.map((s, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}: ${s.alt}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all ${i === index ? "bg-brand w-8" : "w-4 bg-white/35 hover:bg-white/60"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
