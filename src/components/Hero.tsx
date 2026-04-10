"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="mx-auto max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-text">
            Welton Craig Washington, Jr.,{" "}
            <span className="text-accent">MD</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-accent font-medium">
            Psychiatrist &middot; Speaker &middot; Educator
          </p>
          <p className="mt-6 text-muted text-lg leading-relaxed max-w-lg">
            Advancing psychiatric care through education, innovation, and
            evidence-based practice.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-block rounded-[12px] bg-accent px-8 py-3.5 text-sm font-semibold text-background hover:bg-accent/90 transition-colors"
          >
            Book a Speaking Engagement
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex justify-center md:justify-end"
        >
          <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-accent/30 shadow-2xl">
            <Image
              src="/headshot.png"
              alt="Dr. Welton Craig Washington, Jr., MD"
              width={320}
              height={320}
              className="w-full h-full object-cover object-top"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
