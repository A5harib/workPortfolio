"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// Replays a real surf session: commands type out, output lands a beat later.
export function SurfTerminal({ lines, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState({ line: 0, chars: 0 });

  useEffect(() => {
    if (!inView || reduce) return;
    const { line, chars } = step;
    let next;
    let wait;
    if (line >= lines.length) {
      next = { line: 0, chars: 0 };
      wait = 4200;
    } else if (lines[line].kind === "cmd" && chars < lines[line].text.length) {
      next = { line, chars: chars + 1 };
      wait = 38 + Math.random() * 45;
    } else {
      next = { line: line + 1, chars: 0 };
      wait = lines[line].kind === "cmd" ? 420 : 140;
    }
    const t = setTimeout(() => setStep(next), wait);
    return () => clearTimeout(t);
  }, [step, inView, reduce, lines]);

  const shown = reduce ? lines.length : step.line;

  return (
    <div ref={ref} className={`min-h-[19rem] w-full font-mono text-[13px] leading-7 text-code-ink sm:text-[15px] ${className}`}>
      <p className="sr-only">
        {lines.map((l) => (l.kind === "cmd" ? `$ ${l.text}. ` : `${l.text}. `)).join("")}
      </p>
      <div aria-hidden>
        {lines.map((l, i) => {
          const typing = !reduce && i === step.line && l.kind === "cmd";
          if (i >= shown && !typing) return null;
          const text = typing ? l.text.slice(0, step.chars) : l.text;
          return (
            <div
              key={i}
              className={`${l.kind === "cmd" && i > 0 ? "mt-4" : ""} ${
                l.kind === "out" ? "text-code-muted" : ""
              }`}
            >
              {l.kind === "cmd" && <span className="text-code-accent">$ </span>}
              {text}
              {typing && <span className="caret ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-code-accent" />}
            </div>
          );
        })}
        {!reduce && step.line >= lines.length && (
          <div className="mt-4">
            <span className="text-code-accent">$ </span>
            <span className="caret inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-code-accent" />
          </div>
        )}
      </div>
    </div>
  );
}
