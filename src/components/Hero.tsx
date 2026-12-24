"use client";

import { motion } from "framer-motion";
import { company } from "@/lib/data";
import { HeroSlideshow } from "./HeroSlideshow";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-end justify-center overflow-hidden">
      {/* Background slideshow: photos are set in src/lib/data.ts (heroSlides) */}
      <HeroSlideshow />

      {/* Text sits low on the screen so the photos stay the main focus */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pb-24 text-center sm:px-8 sm:pb-28">
        <p className="hero-shadow text-[0.65rem] font-medium uppercase tracking-[0.4em] text-white/90 sm:text-xs">{company.tagline}</p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="hero-shadow mt-3 font-serif text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl"
        >
          We create moments <span className="text-brand italic">people remember.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-7 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href="#work"
            className="bg-brand glow rounded-full px-8 py-3.5 text-center font-semibold text-black transition hover:scale-[1.03]"
          >
            See our work
          </a>
          <a
            href="#contact"
            className="border-brand rounded-full px-8 py-3.5 text-center font-semibold text-white transition hover:scale-[1.03]"
          >
            Get a quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
