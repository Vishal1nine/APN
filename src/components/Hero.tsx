"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { company } from "@/lib/data";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/*
        Hero background video: put a short (5-10s), muted, compressed clip (under ~5 MB)
        on Cloudinary and set it as the <source> below, with a poster image.
      */}
      {/* <video autoPlay muted loop playsInline poster="/hero-poster.jpg" className="absolute inset-0 h-full w-full object-cover opacity-40">
        <source src="https://res.cloudinary.com/<cloud>/video/upload/f_auto,q_auto/hero.mp4" />
      </video> */}

      {/* Brand-coloured light blooms */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-[#a3d65c]/20 blur-[140px]" />
        <div className="absolute -right-40 bottom-0 h-[38rem] w-[38rem] rounded-full bg-[#19b5ee]/20 blur-[150px]" />
        <div className="absolute left-1/2 top-1/3 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-[#3cc7a0]/15 blur-[120px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pt-24 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/lotus.png"
            alt="APN Events & Promotions lotus logo"
            width={600}
            height={600}
            priority
            className="h-40 w-40 drop-shadow-[0_0_40px_rgba(60,199,160,0.35)] sm:h-56 sm:w-56"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-serif text-5xl font-medium leading-[1.05] sm:text-7xl"
        >
          We create moments
          <br />
          <span className="text-brand italic">people remember</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mt-6 max-w-xl text-base text-white/70 sm:text-lg"
        >
          {company.name}: weddings, corporate events, brand activations and promotions, designed and delivered with care.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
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

        <p className="mt-16 text-xs uppercase tracking-[0.4em] text-white/40">{company.tagline}</p>
      </div>
    </section>
  );
}
