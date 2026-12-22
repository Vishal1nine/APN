"use client";

import { motion } from "framer-motion";
import { company } from "@/lib/data";
import { HeroSlideshow } from "./HeroSlideshow";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Background slideshow: photos are set in src/lib/data.ts (heroSlides) */}
      <HeroSlideshow />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pt-24 pb-16 text-center sm:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-5xl font-medium leading-[1.05] sm:text-7xl lg:text-8xl"
        >
          We create moments
          <br />
          <span className="text-brand italic">people remember.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-6 max-w-xl text-base text-white/75 sm:text-lg"
        >
          {company.name}: corporate events, brand activations and promotions, branding and exhibitions, designed and delivered with care.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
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

        <p className="mt-16 text-xs uppercase tracking-[0.4em] text-white/50">{company.tagline}</p>
      </div>
    </section>
  );
}
