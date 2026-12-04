"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Desktop: big rows, and a screenshot that trails the cursor on a spring.
// Phones and tablets: each client as its own card, since there is no hover.
export function ClientList({ clients }) {
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 32, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 320, damping: 32, mass: 0.6 });

  const enter = (i, e) => {
    if (active === null && e?.clientX) {
      x.jump(e.clientX);
      y.jump(e.clientY);
      sx.jump(e.clientX);
      sy.jump(e.clientY);
    }
    setActive(i);
  };

  return (
    <>
      <ul
        onPointerMove={(e) => {
          x.set(e.clientX);
          y.set(e.clientY);
        }}
        onPointerLeave={() => setActive(null)}
        className="hidden border-t border-line lg:block"
      >
        {clients.map((c, i) => {
          const Row = c.href ? "a" : "div";
          const linkProps = c.href ? { href: c.href, target: "_blank", rel: "noreferrer" } : {};
          const on = active === i;
          return (
            <li key={c.id} className="border-b border-line">
              <Row
                {...linkProps}
                onPointerEnter={(e) => enter(i, e)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="group grid grid-cols-12 items-baseline gap-6 py-7 outline-offset-4"
              >
                <span className="label col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={`display col-span-5 text-[clamp(2rem,3.4vw,3.4rem)] transition-[color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    on ? "translate-x-3 text-ink" : active === null ? "text-ink" : "text-ink/35"
                  }`}
                >
                  {c.name}
                </span>
                <span className="col-span-3 text-[15px] text-muted">{c.where}</span>
                <span className="col-span-2 font-mono text-[12px] leading-relaxed text-muted">
                  {c.stack}
                </span>
                <span className="col-span-1 flex justify-end">
                  {c.href ? (
                    <ArrowUpRight
                      size={22}
                      strokeWidth={1.75}
                      className={`transition-[color,translate] duration-300 ${
                        on ? "-translate-y-1 translate-x-1 text-accent" : "text-muted"
                      }`}
                    />
                  ) : (
                    <span className="label">Private</span>
                  )}
                </span>
              </Row>
            </li>
          );
        })}
      </ul>

      <motion.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden lg:block"
      >
        <AnimatePresence>
          {active !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-[400px] translate-x-10 -translate-y-1/2 overflow-hidden rounded-[14px] border border-line-2 bg-card shadow-[0_40px_100px_-20px_rgb(0_0_0/0.8)]"
            >
              <div className="relative aspect-[16/10]">
                {clients.map((c, i) => (
                  <Image
                    key={c.id}
                    src={c.image}
                    alt=""
                    fill
                    sizes="400px"
                    className={`object-cover object-top transition-opacity duration-300 ${
                      i === active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
              <p className="border-t border-line p-4 text-[13px] leading-relaxed text-ink-2">
                {clients[active].body}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <ul className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-6 lg:hidden">
        {clients.map((c, i) => (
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
              <h3 className="display text-[1.9rem]">{c.name}</h3>
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <p className="mt-1 text-sm text-muted">{c.where}</p>
            <p className="mt-3 leading-relaxed text-ink-2">{c.body}</p>
            <p className="mt-3 font-mono text-[12px] text-muted">{c.stack}</p>
            <div className="mt-4">
              {c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[15px] font-medium underline decoration-line-2 underline-offset-[6px] hover:decoration-accent"
                >
                  Visit {c.name}
                  <ArrowUpRight size={15} strokeWidth={2} />
                </a>
              ) : (
                <span className="text-sm text-muted">Private build, no public link</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
