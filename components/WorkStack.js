"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LoopVideo } from "@/components/LoopVideo";
import { SurfTerminal } from "@/components/SurfTerminal";

const DESKTOP = "(min-width: 1024px)";

function subscribeDesktop(onChange) {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function useDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP).matches,
    () => false,
  );
}

function Media({ media, name }) {
  if (media.type === "video") {
    return (
      <div className="relative flex h-full min-h-[440px] items-center justify-center bg-code py-8">
        <div className="relative aspect-[9/16] h-[min(560px,86%)] max-h-[560px] min-h-[380px] overflow-hidden rounded-[26px] border-[5px] border-[#222220] bg-black">
          <LoopVideo
            src={media.src}
            poster={media.poster.src}
            label={media.alt}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <p className="label absolute bottom-5 left-6">{media.caption}</p>
        <p className="label absolute right-6 bottom-5">1080×1920</p>
      </div>
    );
  }

  if (media.type === "terminal") {
    return (
      <div className="relative flex h-full min-h-[380px] flex-col bg-code p-6 sm:p-10">
        <div className="mb-6 flex items-center gap-2" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        <div className="flex flex-1 items-center">
          <SurfTerminal lines={media.lines} className="lg:text-[17px] lg:leading-8" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[300px] overflow-hidden bg-card sm:min-h-[420px]">
      <div className="absolute top-8 left-6 w-[130%] overflow-hidden rounded-[12px] border border-line-2 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)] sm:top-12 sm:left-12 sm:w-[118%]">
        <Image
          src={media.image}
          alt={media.alt}
          sizes="(min-width: 1024px) 900px, 130vw"
          placeholder="blur"
          className="h-auto w-full"
        />
      </div>
      {media.chip && (
        <p className="absolute bottom-5 left-6 rounded-full border border-line-2 bg-bg/80 px-3.5 py-1.5 font-mono text-xs text-ink-2 backdrop-blur-md sm:bottom-8 sm:left-12">
          {media.chip}
        </p>
      )}
      <span className="sr-only">{name}</span>
    </div>
  );
}

function Body({ p, i, total }) {
  return (
    <div className="flex h-full flex-col justify-between gap-10 p-6 sm:p-10">
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <p className="label">
            {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>
          <p className="label text-right">{p.kind}</p>
        </div>
        <h3 className="display mt-6 text-[clamp(2.4rem,4.4vw,4.25rem)]">{p.name}</h3>
        <p className="mt-3 text-sm text-muted">{p.meta}</p>
        <p className="mt-5 max-w-[46ch] text-[16px] leading-relaxed text-ink-2">{p.summary}</p>
      </div>

      <div>
        {p.code && (
          <pre className="mb-7 overflow-x-auto rounded-[14px] border border-line bg-code p-5 font-mono text-[12.5px] leading-6 text-code-ink">
            <code>
              {p.code.map((l, k) => (
                <span key={k} className={`block ${k === 1 ? "mt-3" : ""}`}>
                  {l.kind === "cmd" && <span className="text-code-accent">$ </span>}
                  {l.text}
                </span>
              ))}
            </code>
          </pre>
        )}
        {p.stat && (
          <div className="mb-7">
            <p className="display text-[clamp(2.6rem,4vw,3.75rem)] text-accent">{p.stat.value}</p>
            <p className="mt-2 max-w-[44ch] text-sm leading-relaxed text-ink-2">{p.stat.label}</p>
          </div>
        )}
        {p.note && (
          <p className="mb-7 max-w-[44ch] border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink-2">
            {p.note}
          </p>
        )}
        <dl className="space-y-2.5 border-t border-line pt-5 [@media(min-width:1024px)_and_(max-height:820px)]:hidden">
          {p.specs.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-3 text-[13px]">
              <dt className="font-mono text-muted">{k}</dt>
              <dd className="text-ink-2">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {p.links.length === 0 && p.privateNote && (
            <span className="text-sm text-muted">{p.privateNote}</span>
          )}
          {p.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 text-[15px] font-medium text-ink underline decoration-line-2 decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent"
            >
              {l.label}
              <ArrowUpRight
                size={15}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

// Each chapter pins to the viewport and the next one slides over it, while the
// one underneath shrinks back and dims. Phones get a plain stack.
function Chapter({ p, i, total, progress, desktop }) {
  const last = i === total - 1;
  const start = i / (total - 1);
  const end = last ? 1 : (i + 1) / (total - 1);
  const scale = useTransform(progress, last ? [0, 1] : [start, 1], last ? [1, 1] : [1, 1 - (total - 1 - i) * 0.04]);
  const shade = useTransform(progress, last ? [0, 1] : [start, end], last ? [0, 0] : [0, 0.6]);

  return (
    <div className="lg:sticky lg:top-0 lg:h-[100dvh] lg:pt-[5.5rem]">
      <motion.article
        id={`project-${p.id}`}
        style={desktop ? { scale, top: i * 10 } : undefined}
        className="relative w-full origin-top overflow-hidden rounded-[22px] border border-line bg-surface lg:h-[min(calc(100dvh-10.5rem),760px)]"
      >
        <div className="grid h-full grid-cols-1 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-7 lg:border-l lg:border-line">
            <Media media={p.media} name={p.name} />
          </div>
          <div className="lg:order-1 lg:col-span-5">
            <Body p={p} i={i} total={total} />
          </div>
        </div>
        {desktop && (
          <motion.div
            aria-hidden
            style={{ opacity: shade }}
            className="pointer-events-none absolute inset-0 bg-bg"
          />
        )}
      </motion.article>
    </div>
  );
}

export function WorkStack({ projects }) {
  const ref = useRef(null);
  const desktop = useDesktop();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <div ref={ref} className="relative grid grid-cols-1 gap-6 lg:block">
      {projects.map((p, i) => (
        <Chapter
          key={p.id}
          p={p}
          i={i}
          total={projects.length}
          progress={scrollYProgress}
          desktop={desktop}
        />
      ))}
    </div>
  );
}
