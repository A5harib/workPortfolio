"use client";

import { useEffect, useRef, useState } from "react";
import { profile, projects, skills } from "@/lib/content";

const COMMANDS = {
  help: "List commands",
  about: "Who I am",
  projects: "List my work",
  open: "Open a project, e.g. open 2 or open todin",
  stack: "Tools I use",
  contact: "How to reach me",
  email: "Copy my email address",
  hire: "Jump to the contact form",
  clear: "Clear the screen",
};

const SUGGESTIONS = ["projects", "open 1", "stack", "email", "hire"];

const welcome = [
  {
    type: "out",
    body: (
      <>
        This terminal works. Type <Cmd>help</Cmd> or tap a command below.
      </>
    ),
  },
];

function Cmd({ children }) {
  return <span className="text-[var(--term-accent)]">{children}</span>;
}

function findProject(arg) {
  if (!arg) return null;
  const n = Number(arg);
  if (Number.isInteger(n) && n >= 1 && n <= projects.length) return projects[n - 1];
  const q = arg.toLowerCase();
  return projects.find(
    (p) => p.slug.startsWith(q) || p.title.toLowerCase().startsWith(q),
  );
}

function focusContactForm() {
  const section = document.getElementById("contact");
  if (!section) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  setTimeout(() => document.getElementById("contact-name")?.focus({ preventScroll: true }), reduce ? 0 : 500);
}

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
            <div className="grid grid-cols-[6rem_1fr] gap-x-3">
              {Object.entries(COMMANDS).map(([c, d]) => (
                <div key={c} className="contents">
                  <Cmd>{c}</Cmd>
                  <span className="text-[var(--term-muted)]">{d}</span>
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
          body: `${profile.name}. ${profile.role} in Lahore with 3+ years of client work in Next.js, React, Node and Convex. Available for freelance projects.`,
        },
      ];
    case "projects":
    case "ls":
      return [
        {
          type: "out",
          body: (
            <div className="space-y-0.5">
              {projects.map((p, i) => (
                <div key={p.slug} className="grid grid-cols-[1.5rem_8rem_1fr] gap-x-2">
                  <span className="text-[var(--term-muted)]">{i + 1}</span>
                  <span>{p.title}</span>
                  <span className="truncate text-[var(--term-muted)]">{p.kind}</span>
                </div>
              ))}
              <div className="pt-1 text-[var(--term-muted)]">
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
              ? `No project matches "${arg}". Run projects to see the list.`
              : "Which one? Try open 1 or open todin.",
          },
        ];
      }
      window.open(p.link, "_blank", "noopener,noreferrer");
      return [{ type: "out", body: `Opening ${p.title} in a new tab.` }];
    }
    case "stack":
      return [
        {
          type: "out",
          body: (
            <div className="space-y-0.5">
              {Object.entries(skills).map(([group, items]) => (
                <div key={group} className="grid grid-cols-[6rem_1fr] gap-x-3">
                  <span className="text-[var(--term-muted)]">{group}</span>
                  <span>{items.join(", ")}</span>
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
            <div className="grid grid-cols-[6rem_1fr] gap-x-3">
              <span className="text-[var(--term-muted)]">email</span>
              <a className="underline-offset-2 hover:underline" href={`mailto:${profile.email}`}>{profile.email}</a>
              <span className="text-[var(--term-muted)]">phone</span>
              <span>{profile.phone}</span>
              <span className="text-[var(--term-muted)]">github</span>
              <a className="underline-offset-2 hover:underline" href={profile.github} target="_blank" rel="noreferrer">a5harib</a>
              <span className="text-[var(--term-muted)]">linkedin</span>
              <a className="underline-offset-2 hover:underline" href={profile.linkedin} target="_blank" rel="noreferrer">asharib-hashmi</a>
            </div>
          ),
        },
      ];
    case "email":
      navigator.clipboard?.writeText(profile.email).catch(() => {});
      return [{ type: "out", body: `Copied ${profile.email} to your clipboard.` }];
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
        className="terminal overflow-hidden rounded-lg border font-mono text-[13px] leading-relaxed"
        onClick={() => inputRef.current?.focus({ preventScroll: true })}
      >
        <div className="flex items-center justify-between border-b border-[var(--term-line)] px-4 py-2.5 text-xs text-[var(--term-muted)]">
          <span>asharib@portfolio</span>
          <span>~</span>
        </div>

        <div
          ref={scrollRef}
          className="h-72 overflow-y-auto px-4 py-3 sm:h-80"
          role="log"
          aria-live="polite"
        >
          {lines.map((line, i) => (
            <div key={i} className={line.type === "cmd" ? "mt-3 first:mt-0" : "mt-1"}>
              {line.type === "cmd" ? (
                <span>
                  <span className="text-[var(--term-accent)]">$</span> {line.body}
                </span>
              ) : (
                <div className={line.type === "err" ? "text-[var(--term-error)]" : ""}>
                  {line.body}
                </div>
              )}
            </div>
          ))}

          <label className="mt-3 flex items-center gap-2">
            <span className="text-[var(--term-accent)]" aria-hidden>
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
              className="w-full bg-transparent caret-[var(--term-accent)] outline-none placeholder:text-[var(--term-muted)]"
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
            className="rounded-lg border border-[var(--line)] px-2.5 py-1 font-mono text-xs text-[var(--muted)] transition-colors hover:border-[var(--fg)] hover:text-[var(--fg)] active:scale-[0.98]"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
