"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Copy, CornerDownLeft, Hash, Mail, Search } from "lucide-react";
import { clients, contact, projects } from "@/lib/work";

const host = (href) => new URL(href).hostname.replace(/^www\./, "");

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

const ITEMS = [
  { group: "Go to", label: "Selected work", hint: "#work", icon: Hash, go: "work" },
  { group: "Go to", label: "Client work", hint: "#clients", icon: Hash, go: "clients" },
  { group: "Go to", label: "About", hint: "#about", icon: Hash, go: "about" },
  { group: "Go to", label: "Contact form", hint: "#contact", icon: Hash, go: "contact" },
  { group: "Reach me", label: "Copy my email address", hint: contact.email, icon: Copy, copy: contact.email },
  { group: "Reach me", label: "Write me an email", hint: "mail", icon: Mail, href: `mailto:${contact.email}` },
  { group: "Reach me", label: "GitHub", hint: "a5harib", icon: ArrowUpRight, href: contact.github },
  { group: "Reach me", label: "LinkedIn", hint: "asharib-hashmi", icon: ArrowUpRight, href: contact.linkedin },
  ...projects
    .filter((p) => p.links.length)
    .map((p) => ({
      group: "Open a project",
      label: p.name,
      hint: host(p.links[0].href),
      icon: ArrowUpRight,
      href: p.links[0].href,
    })),
  ...clients
    .filter((c) => c.href)
    .map((c) => ({
      group: "Open a client site",
      label: c.name,
      hint: host(c.href),
      icon: ArrowUpRight,
      href: c.href,
    })),
];

const noop = () => () => {};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [flash, setFlash] = useState("");
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS;
    return ITEMS.filter((it) => `${it.label} ${it.hint} ${it.group}`.toLowerCase().includes(q));
  }, [query]);

  const show = () => {
    setQuery("");
    setIndex(0);
    setFlash("");
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? "");
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else show();
      } else if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }, [index]);

  async function runItem(it) {
    if (!it) return;
    if (it.copy) {
      try {
        await navigator.clipboard.writeText(it.copy);
        setFlash("Copied to your clipboard");
      } catch {
        setFlash("Could not copy. The address is " + it.copy);
      }
      setTimeout(() => setOpen(false), 900);
      return;
    }
    setOpen(false);
    if (it.go) setTimeout(() => scrollToId(it.go), 60);
    else if (it.href?.startsWith("mailto:")) window.location.href = it.href;
    else if (it.href) window.open(it.href, "_blank", "noopener,noreferrer");
  }

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runItem(results[index]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        className="inline-flex items-center gap-2.5 rounded-full border border-line-2 px-4 py-1.5 lg:pr-1.5 lg:pl-3.5 text-sm text-ink-2 transition-colors hover:border-ink/40 hover:text-ink active:scale-[0.98]"
      >
        <span className="lg:hidden">Menu</span>
        <span className="hidden lg:inline">Jump to</span>
        <kbd className="hidden rounded-full bg-white/8 px-2 py-0.5 font-mono text-[11px] text-muted lg:inline">
          ⌘K
        </kbd>
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                className="fixed inset-0 z-[100] flex items-start justify-center px-3 pt-[12vh] sm:px-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <button
                  type="button"
                  aria-label="Close"
                  tabIndex={-1}
                  onClick={close}
                  className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Jump to"
                  initial={{ opacity: 0, y: -12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full max-w-[560px] overflow-hidden rounded-[14px] border border-line-2 bg-card shadow-[0_40px_120px_-20px_rgb(0_0_0/0.9)]"
                >
                  <label className="flex items-center gap-3 border-b border-line px-4">
                    <Search size={17} strokeWidth={2} className="shrink-0 text-muted" />
                    <span className="sr-only">Search</span>
                    <input
                      autoFocus
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setIndex(0);
                      }}
                      onKeyDown={onInputKey}
                      placeholder="Search projects, sections, contact"
                      role="combobox"
                      aria-expanded="true"
                      aria-controls="palette-list"
                      aria-activedescendant={results[index] ? `palette-${index}` : undefined}
                      className="h-14 w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
                    />
                    <kbd className="hidden shrink-0 rounded-md border border-line-2 px-1.5 py-0.5 font-mono text-[11px] text-muted sm:block">
                      esc
                    </kbd>
                  </label>

                  <ul
                    id="palette-list"
                    ref={listRef}
                    role="listbox"
                    className="max-h-[min(60vh,440px)] overflow-y-auto p-2"
                  >
                    {results.length === 0 && (
                      <li className="px-3 py-10 text-center text-sm text-muted">
                        Nothing matches “{query}”.
                      </li>
                    )}
                    {results.map((it, i) => {
                      const head = i === 0 || results[i - 1].group !== it.group;
                      const Icon = it.icon;
                      const on = i === index;
                      return (
                        <li key={`${it.group}-${it.label}`} role="presentation">
                          {head && <p className="label px-3 pt-3 pb-1.5">{it.group}</p>}
                          <div
                            id={`palette-${i}`}
                            data-index={i}
                            role="option"
                            aria-selected={on}
                            onMouseMove={() => setIndex(i)}
                            onClick={() => runItem(it)}
                            className={`flex cursor-pointer items-center gap-3 rounded-[10px] px-3 py-2.5 text-[15px] ${
                              on ? "bg-white/[0.07] text-ink" : "text-ink-2"
                            }`}
                          >
                            <Icon size={15} strokeWidth={2} className={on ? "text-accent" : "text-muted"} />
                            <span className="flex-1 truncate">{it.label}</span>
                            <span className="hidden truncate font-mono text-xs text-muted sm:block">{it.hint}</span>
                            {on && <CornerDownLeft size={14} strokeWidth={2} className="shrink-0 text-muted" />}
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[11px] text-muted">
                    <span aria-live="polite">{flash || "↑ ↓ to move, enter to open"}</span>
                    <span>
                      {results.length} {results.length === 1 ? "result" : "results"}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
