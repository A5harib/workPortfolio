"use client";

import { useEffect, useRef, useState } from "react";
import { about, blinked, clients, contact, moxel, sprocket, surf, trading, wenote } from "@/lib/work";

// A real terminal: every command does something on this page.
const PROJECTS = [
  { slug: "moxel", title: moxel.name, kind: "My analytics product", href: moxel.links[0].href },
  { slug: "sprocket", title: sprocket.name, kind: "GPU reel renderer", href: sprocket.links[0].href },
  { slug: "blinked", title: blinked.name, kind: blinked.kind, href: blinked.links[0].href },
  { slug: "bots", title: "Crypto bots", kind: "Forecasting models", href: trading.links[0].href },
  { slug: "surf", title: surf.name, kind: surf.kind, href: null },
  { slug: "wenote", title: wenote.name, kind: "Final year project", href: wenote.links[0].href },
  ...clients.map((c) => ({ slug: c.id, title: c.name, kind: c.where, href: c.href })),
];

const COMMANDS = {
  help: "List commands",
  about: "Who I am",
  projects: "List my work",
  open: "Open one, e.g. open 1 or open sprocket",
  stack: "Tools I use",
  contact: "How to reach me",
  email: "Copy my email address",
  hire: "Jump to the contact form",
  clear: "Clear the screen",
};

const SUGGESTIONS = ["projects", "open 1", "stack", "email", "hire"];

function Cmd({ children }) {
  return <span className="text-code-accent">{children}</span>;
}

const welcome = [
  {
    type: "out",
    body: (
      <>
        Type <Cmd>help</Cmd>, or tap a command below.
      </>
    ),
  },
];

function findProject(arg) {
  if (!arg) return null;
  const n = Number(arg);
  if (Number.isInteger(n) && n >= 1 && n <= PROJECTS.length) return PROJECTS[n - 1];
  const q = arg.toLowerCase();
  return PROJECTS.find((p) => p.slug.startsWith(q) || p.title.toLowerCase().startsWith(q));
}

function focusContactForm() {
  const section = document.getElementById("contact");
  if (!section) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  setTimeout(
    () => document.getElementById("contact-name")?.focus({ preventScroll: true }),
    reduce ? 0 : 600,
  );
}

const linkClass = "underline-offset-2 hover:underline";

function run(raw) {
  const [name, ...rest] = raw.trim().split(/\s+/);
  const cmd = (name || "").toLowerCase();
  const arg = rest.join(" ");

  switch (cmd) {
    case "":
      return [];
    case "help":
      return [
        {
          type: "out",
          body: (
            <div className="grid grid-cols-[5.5rem_1fr] gap-x-3">
              {Object.entries(COMMANDS).map(([c, d]) => (
                <div key={c} className="contents">
                  <Cmd>{c}</Cmd>
                  <span className="text-code-muted">{d}</span>
                </div>
              ))}
            </div>
          ),
        },
      ];
    case "about":
    case "whoami":
      return [
        {
          type: "out",
          body: "Asharib Hashmi. Full-stack developer in Lahore and final-year software engineering student. I build client sites and my own product, Moxel.",
        },
      ];
    case "projects":
    case "ls":
      return [
        {
          type: "out",
          body: (
            <div className="space-y-0.5">
              {PROJECTS.map((p, i) => (
                <div key={p.slug} className="grid grid-cols-[1.5rem_8.5rem_1fr] gap-x-2">
                  <span className="text-code-muted">{i + 1}</span>
                  <span className="truncate">{p.title}</span>
                  <span className="truncate text-code-muted">{p.kind}</span>
                </div>
              ))}
              <div className="pt-1 text-code-muted">
                Run <Cmd>open 1</Cmd> to visit one.
              </div>
            </div>
          ),
        },
      ];
    case "open": {
      const p = findProject(arg);
      if (!p) {
        return [
          {
            type: "err",
            body: arg
              ? `Nothing matches "${arg}". Run projects to see the list.`
              : "Which one? Try open 1 or open sprocket.",
          },
        ];
      }
      if (!p.href) {
        return [{ type: "out", body: `${p.title} is a private build with no public link.` }];
      }
      window.open(p.href, "_blank", "noopener,noreferrer");
      return [{ type: "out", body: `Opening ${p.title} in a new tab.` }];
    }
    case "stack":
      return [
        {
          type: "out",
          body: (
            <div className="space-y-0.5">
              {about.stack.map((s) => (
                <div key={s.group} className="grid grid-cols-[3.5rem_1fr] gap-x-3">
                  <span className="text-code-muted">{s.group}</span>
                  <span>{s.items}</span>
                </div>
              ))}
            </div>
          ),
        },
      ];
    case "contact":
      return [
        {
          type: "out",
          body: (
            <div className="grid grid-cols-[5.5rem_1fr] gap-x-3">
              <span className="text-code-muted">email</span>
              <a className={linkClass} href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              <span className="text-code-muted">phone</span>
              <a className={linkClass} href={contact.phoneHref}>
                {contact.phone}
              </a>
              <span className="text-code-muted">github</span>
              <a className={linkClass} href={contact.github} target="_blank" rel="noreferrer">
                a5harib
              </a>
              <span className="text-code-muted">linkedin</span>
              <a className={linkClass} href={contact.linkedin} target="_blank" rel="noreferrer">
                asharib-hashmi
              </a>
            </div>
          ),
        },
      ];
    case "email":
      navigator.clipboard?.writeText(contact.email).catch(() => {});
      return [{ type: "out", body: `Copied ${contact.email} to your clipboard.` }];
    case "hire":
      focusContactForm();
      return [{ type: "out", body: "Taking you to the contact form." }];
    case "sudo":
      return [{ type: "err", body: "Nice try." }];
    default:
      return [{ type: "err", body: `command not found: ${cmd}. Type help to see what works.` }];
  }
}

export default function Terminal() {
  const [lines, setLines] = useState(welcome);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  const execute = (raw) => {
    const trimmed = raw.trim();
    if (trimmed.toLowerCase() === "clear") {
      setLines([]);
    } else {
      const output = run(trimmed);
      setLines((prev) => [...prev, { type: "cmd", body: trimmed }, ...output]);
    }
    if (trimmed) setHistory((h) => [...h, trimmed]);
    setCursor(-1);
    setInput("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      execute(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor === -1) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(-1);
        setInput("");
      } else {
        setCursor(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      const match = Object.keys(COMMANDS).find((c) => input && c.startsWith(input.toLowerCase()));
      if (match) {
        e.preventDefault();
        setInput(match + (match === "open" ? " " : ""));
      }
    }
  };

  return (
    <div>
      <div
        className="overflow-hidden rounded-[14px] bg-code font-mono text-[13px] leading-relaxed text-code-ink"
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-code-muted">
          <span>asharib@portfolio</span>
          <span>~</span>
        </div>

        <div ref={scrollRef} className="h-72 overflow-y-auto px-4 py-3" role="log" aria-live="polite">
          {lines.map((line, i) => (
            <div key={i} className={line.type === "cmd" ? "mt-3 first:mt-0" : "mt-1"}>
              {line.type === "cmd" ? (
                <span>
                  <span className="text-code-accent">$</span> {line.body}
                </span>
              ) : (
                <div className={line.type === "err" ? "text-red-300" : ""}>{line.body}</div>
              )}
            </div>
          ))}

          <label className="mt-3 flex items-center gap-2">
            <span className="text-code-accent" aria-hidden>
              $
            </span>
            <span className="sr-only">Terminal command</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              className="w-full bg-transparent text-base caret-code-accent outline-none placeholder:text-code-muted sm:text-[13px]"
              placeholder="type a command"
            />
          </label>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => execute(s)}
            className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-ink/40 hover:text-ink active:scale-[0.98]"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
