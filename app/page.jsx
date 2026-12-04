import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { DitherField } from "@/components/DitherField";
import { LahoreClock } from "@/components/Clock";
import { CommandPalette } from "@/components/CommandPalette";
import { Reveal } from "@/components/Reveal";
import { WorkStack } from "@/components/WorkStack";
import { ClientList } from "@/components/ClientList";
import { ScrollWords } from "@/components/ScrollWords";
import { CopyEmail } from "@/components/CopyEmail";
import { ContactForm } from "@/components/ContactForm";
import { about, clients, contact, projects, proof } from "@/lib/work";

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/70 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-8 place-items-center rounded-full bg-ink font-mono text-[11px] font-semibold text-on-ink">
            AH
          </span>
          <span className="hidden text-[15px] font-medium tracking-[-0.01em] sm:inline">
            Asharib Hashmi
          </span>
        </a>

        <p className="label hidden items-center gap-2 md:flex">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70 motion-reduce:hidden" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
          </span>
          Lahore <LahoreClock /> PKT
        </p>

        <nav className="flex items-center gap-6 text-[15px] text-muted">
          <a href="#work" className="hidden transition-colors hover:text-ink lg:inline">
            Work
          </a>
          <a href="#clients" className="hidden transition-colors hover:text-ink lg:inline">
            Clients
          </a>
          <a href="#about" className="hidden transition-colors hover:text-ink lg:inline">
            About
          </a>
          <CommandPalette />
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden">
      <DitherField className="absolute inset-0 -z-20 h-full w-full" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--bg)_6%,rgb(11_11_10/0.6)_32%,transparent_60%)] lg:bg-[linear-gradient(to_top,var(--bg)_8%,rgb(11_11_10/0.55)_45%,transparent_75%)]"
      />

      <p className="label wrap absolute inset-x-0 top-24 hidden justify-end text-right lg:flex">
        <span className="max-w-[34ch] rounded-[10px] border border-line bg-bg/80 px-3.5 py-2.5 leading-relaxed text-ink-2 backdrop-blur-md">
          Fig. 1: a fragment shader written for this page. Warped noise, Bayer dithered, follows
          your cursor.
        </span>
      </p>

      <div className="wrap flex flex-1 flex-col justify-end pt-28 pb-12">
        <Reveal delay={0.05}>
          <p className="label flex items-center gap-2 text-ink-2">
            <span className="size-1.5 rounded-full bg-accent" />
            Open for freelance work
          </p>
        </Reveal>

        <h1 className="display mt-6 text-[clamp(2.9rem,10.4vw,10.5rem)]">
          <Reveal as="span" delay={0.1} className="block">
            Full stack,
          </Reveal>
          <Reveal as="span" delay={0.18} className="block">
            all the way
          </Reveal>
          <Reveal as="span" delay={0.26} className="block">
            down<span className="text-accent">.</span>
          </Reveal>
        </h1>

        <div className="mt-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <Reveal delay={0.34} className="lg:col-span-6">
            <p className="max-w-[50ch] text-lg leading-relaxed text-ink-2">
              I’m Asharib Hashmi, a developer in Lahore. I build client sites, my own analytics
              product, a Rust GPU renderer, and the models behind seven paper-trading bots.
            </p>
          </Reveal>
          <Reveal delay={0.42} className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-[15px] font-semibold text-on-ink transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
            >
              Start a project
              <ArrowRight
                size={17}
                strokeWidth={2.25}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-bg/40 px-6 py-3.5 text-[15px] font-medium text-ink backdrop-blur-sm transition-colors duration-300 hover:border-ink/50 active:scale-[0.98]"
            >
              See the work
              <ArrowDown size={16} strokeWidth={2} />
            </a>
          </Reveal>
        </div>
      </div>

      <div className="wrap pb-8">
        <dl className="grid grid-cols-2 gap-y-6 border-t border-line-2 pt-5 lg:grid-cols-4">
          {proof.map((p, i) => (
            <Reveal
              key={p.value}
              delay={0.5 + i * 0.06}
              className="pr-4 lg:px-6 lg:first:pl-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-line"
            >
              <dt className="sr-only">{p.label}</dt>
              <dd>
                <span className="block font-mono text-2xl tracking-tight text-ink sm:text-3xl">
                  {p.value}
                </span>
                <span className="mt-1.5 block max-w-[30ch] text-[13px] leading-snug text-muted">
                  {p.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function WorkSection() {
  return (
    <section id="work" className="pt-28 md:pt-40">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <h2 className="display text-[clamp(2.6rem,6.5vw,6rem)]">Selected work</h2>
          <p className="label pb-2">
            {String(projects.length).padStart(2, "0")} projects, all built by me
          </p>
        </Reveal>
        <div className="mt-8 lg:mt-0">
          <WorkStack projects={projects} />
        </div>
      </div>
    </section>
  );
}

function ClientsSection() {
  return (
    <section id="clients" className="wrap pt-28 pb-28 md:pt-44 md:pb-40">
      <Reveal className="grid grid-cols-1 items-end gap-6 pb-10 lg:grid-cols-12">
        <h2 className="display text-[clamp(2.6rem,6.5vw,6rem)] lg:col-span-8">Client work</h2>
        <p className="max-w-[42ch] text-[17px] leading-relaxed text-muted lg:col-span-4">
          Sites and web apps for businesses, from a Dubai brokerage to a Toronto rental company.
          <span className="hidden lg:inline"> Hover a row to see it.</span>
        </p>
      </Reveal>
      <ClientList clients={clients} />
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="wrap border-t border-line py-28 md:py-40">
      <p className="label">About</p>
      <ScrollWords
        text={about.statement}
        className="mt-8 max-w-[34ch] text-[clamp(1.8rem,3.7vw,3.5rem)] leading-[1.1] font-medium tracking-[-0.035em]"
      />

      <div className="mt-20 grid grid-cols-1 gap-12 border-t border-line pt-10 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="label">Education</p>
          <p className="mt-4 max-w-[28ch] text-[17px] leading-relaxed">{about.education}</p>
          <p className="mt-2 text-sm text-muted">Final year</p>
        </Reveal>
        <Reveal delay={0.06} className="md:col-span-5">
          <p className="label">Stack</p>
          <dl className="mt-4 space-y-3">
            {about.stack.map((s) => (
              <div key={s.group} className="grid grid-cols-[4rem_1fr] gap-3">
                <dt className="font-mono text-[13px] leading-7 text-muted">{s.group}</dt>
                <dd className="text-[17px] leading-7">{s.items}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.12} className="md:col-span-3">
          <p className="label">Elsewhere</p>
          <ul className="mt-4 space-y-3 text-[17px]">
            {[
              { label: "GitHub", href: contact.github },
              { label: "LinkedIn", href: contact.linkedin },
            ].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 underline decoration-line-2 underline-offset-[6px] transition-colors hover:decoration-accent"
                >
                  {l.label}
                  <ArrowUpRight size={15} strokeWidth={2} />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="wrap pb-24">
      <div className="grid grid-cols-1 gap-14 rounded-[22px] border border-line bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-16">
        <Reveal className="flex flex-col justify-between gap-12 lg:col-span-6">
          <div>
            <p className="label">Contact</p>
            <h2 className="display mt-6 text-[clamp(3rem,6.4vw,6.25rem)]">
              Got a<br />
              project<span className="text-accent">?</span>
            </h2>
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-ink-2">
              Tell me what you’re building. I read every message and reply by email.
            </p>
          </div>
          <div className="space-y-6">
            <CopyEmail email={contact.email} />
            <p className="text-muted">
              Or call{" "}
              <a
                href={contact.phoneHref}
                className="text-ink-2 underline decoration-line-2 underline-offset-[6px] hover:decoration-accent"
              >
                {contact.phone}
              </a>
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-6">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="wrap flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Asharib Hashmi</p>
        <p>Built with Next.js 16 and Convex. The hero is a WebGL shader.</p>
        <a href="#top" className="transition-colors hover:text-ink">
          Back to top
        </a>
      </div>
      <p
        aria-hidden
        className="display -mb-[3vw] text-center text-[17.5vw] whitespace-nowrap text-card select-none"
      >
        ASHARIB
      </p>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WorkSection />
        <ClientsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
