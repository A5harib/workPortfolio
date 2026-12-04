"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

// Text arrives first, top to bottom; the screenshots follow so the eye lands on the headline.
const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export function Hero({ shots }) {
  return (
    <section className="wrap grid grid-cols-1 items-center gap-12 pt-12 pb-20 md:pt-20 md:pb-28 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-6">
        <motion.p
          {...rise(0)}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 text-sm text-ink-2"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Open for freelance work
        </motion.p>

        <motion.h1
          {...rise(0.08)}
          className="max-w-[12ch] text-[clamp(2.75rem,7vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
        >
          I build web products end to end.
        </motion.h1>

        <motion.p
          {...rise(0.16)}
          className="mt-7 max-w-[44ch] text-lg leading-relaxed text-muted"
        >
          Full-stack developer in Lahore. Client sites, my own analytics product
          Moxel, and the Rust and Node tools behind them.
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-on-ink transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
          >
            Get in touch
            <ArrowRight
              size={17}
              strokeWidth={2}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#work"
            className="inline-flex items-center rounded-full border border-line px-6 py-3.5 text-[15px] font-medium text-ink transition-colors duration-300 hover:border-ink/40 active:scale-[0.98]"
          >
            See the work
          </a>
        </motion.div>
      </div>

      <div className="relative lg:col-span-6">
        <div className="relative aspect-[6/5] w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease }}
            className="shot-shadow absolute top-0 right-0 w-[88%] overflow-hidden rounded-[14px] border border-line bg-card"
          >
            <Image
              src={shots.main.image}
              alt={shots.main.alt}
              sizes="(min-width: 1024px) 560px, 88vw"
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
              className="h-auto w-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.38, ease }}
            className="shot-shadow absolute bottom-[3%] left-0 w-[50%] overflow-hidden rounded-[14px] border border-line bg-card"
          >
            <Image
              src={shots.left.image}
              alt={shots.left.alt}
              sizes="(min-width: 1024px) 320px, 50vw"
              placeholder="blur"
              className="h-auto w-full"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className="shot-shadow absolute right-[5%] bottom-0 w-[44%] overflow-hidden rounded-[14px] border border-line bg-card"
          >
            <Image
              src={shots.right.image}
              alt={shots.right.alt}
              sizes="(min-width: 1024px) 280px, 44vw"
              placeholder="blur"
              className="h-auto w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
