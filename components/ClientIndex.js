"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function VisitLink({ href, name }) {
  if (!href) {
    return <span className="text-sm text-muted">Private build, no public link</span>;
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-ink underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent"
    >
      Visit {name}
      <ArrowUpRight
        size={16}
        strokeWidth={2}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

// Desktop: a list of names drives one large preview. Phone: each client stacks
// as its own block, since there is no hover to drive a preview.
export function ClientIndex({ clients }) {
  const [activeId, setActiveId] = useState(clients[0].id);
  const active = clients.find((c) => c.id === activeId) ?? clients[0];

  return (
    <>
      <div className="hidden gap-10 lg:grid lg:grid-cols-12">
        <ul className="lg:col-span-5" aria-label="Client projects">
          {clients.map((c) => {
            const on = c.id === activeId;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onMouseEnter={() => setActiveId(c.id)}
                  onFocus={() => setActiveId(c.id)}
                  onClick={() => setActiveId(c.id)}
                  className="group relative flex w-full items-baseline justify-between gap-6 py-4 pl-5 text-left"
                >
                  <span
                    aria-hidden
                    className={`absolute top-1/2 left-0 h-7 w-[3px] -translate-y-1/2 rounded-full bg-accent transition-all duration-300 ${
                      on ? "opacity-100" : "scale-y-0 opacity-0"
                    }`}
                  />
                  <span
                    className={`text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-[-0.03em] transition-colors duration-300 ${
                      on ? "text-ink" : "text-muted group-hover:text-ink-2"
                    }`}
                  >
                    {c.name}
                  </span>
                  <span className="shrink-0 text-sm text-muted">{c.where}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="lg:col-span-7">
          <div className="sticky top-24">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="shot-shadow overflow-hidden rounded-[14px] border border-line bg-card">
                  <Image
                    src={active.image}
                    alt={active.alt}
                    sizes="(min-width: 1280px) 680px, 56vw"
                    placeholder="blur"
                    className="aspect-[16/10] h-auto w-full object-cover object-top"
                  />
                </div>
                <p className="mt-6 max-w-[58ch] text-[17px] leading-relaxed text-ink-2">
                  {active.body}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono text-[13px] text-muted">{active.stack}</p>
                  <VisitLink href={active.href} name={active.name} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-14 sm:grid-cols-2 sm:gap-x-6 lg:hidden">
        {clients.map((c) => (
          <li key={c.id}>
            <div className="overflow-hidden rounded-[14px] border border-line bg-card">
              <Image
                src={c.image}
                alt={c.alt}
                sizes="(min-width: 640px) 46vw, 92vw"
                placeholder="blur"
                className="aspect-[16/10] h-auto w-full object-cover object-top"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h3 className="text-2xl font-medium tracking-[-0.03em]">{c.name}</h3>
              <span className="text-right text-sm text-muted">{c.where}</span>
            </div>
            <p className="mt-3 leading-relaxed text-ink-2">{c.body}</p>
            <p className="mt-3 font-mono text-[13px] text-muted">{c.stack}</p>
            <div className="mt-4">
              <VisitLink href={c.href} name={c.name} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
