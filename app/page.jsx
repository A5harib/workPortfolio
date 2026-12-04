import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { ClientIndex } from "@/components/ClientIndex";
import { ContactForm } from "@/components/ContactForm";
import Terminal from "@/components/Terminal";
import {
  about,
  blinked,
  clients,
  contact,
  heroShots,
  moxel,
  sprocket,
  surf,
  trading,
  wenote,
} from "@/lib/work";

function ExtLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-1 text-[15px] font-medium text-ink underline decoration-line decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent"
    >
      {children}
      <ArrowUpRight
        size={15}
        strokeWidth={2}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

function Links({ links }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((l) => (
        <ExtLink key={l.href} href={l.href}>
          {l.label}
        </ExtLink>
      ))}
    </div>
  );
}

function Shot({ image, alt, sizes, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-[14px] border border-line bg-card ${className}`}>
      <Image src={image} alt={alt} sizes={sizes} placeholder="blur" className="h-auto w-full" />
    </div>
  );
}

function SectionHead({ title, children }) {
  return (
    <div className="grid gap-5 md:grid-cols-12 md:items-end">
      <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em] md:col-span-7">
        {title}
      </h2>
      {children && (
        <p className="max-w-[46ch] text-[17px] leading-relaxed text-muted md:col-span-5">
          {children}
        </p>
      )}
    </div>
  );
}

function ProjectHead({ name, kind }) {
  return (
    <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 className="text-2xl font-medium tracking-[-0.03em]">{name}</h3>
      <span className="text-sm text-muted">{kind}</span>
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="text-[15px] font-semibold tracking-[-0.02em]">
          Asharib Hashmi
        </a>
        <nav className="flex items-center gap-7 text-[15px] text-muted">
          <a href="#work" className="hidden transition-colors hover:text-ink sm:inline">
            Work
          </a>
          <a href="#clients" className="hidden transition-colors hover:text-ink sm:inline">
            Clients
          </a>
          <a href="#about" className="hidden transition-colors hover:text-ink sm:inline">
            About
          </a>
          <a
            href="#contact"
            className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-on-ink transition-transform duration-300 hover:-translate-y-px active:scale-[0.98]"
          >
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  );
}

function MoxelSection() {
  return (
    <section id="work" className="wrap border-t border-line py-20 md:py-28">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        <Reveal className="lg:col-span-5">
          <p className="text-sm text-muted">{moxel.since}</p>
          <h2 className="mt-3 text-[clamp(3rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            {moxel.name}
          </h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink-2">{moxel.summary}</p>
          <div className="mt-8">
            <Links links={moxel.links} />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <Shot
            image={moxel.image}
            alt={moxel.alt}
            sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 92vw"
            className="shot-shadow"
          />
        </Reveal>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-5">
          <pre className="overflow-x-auto rounded-[14px] bg-code p-6 font-mono text-[13px] leading-7 text-code-ink">
            <code>
              {moxel.snippet.map((l, i) =>
                l.kind === "gap" ? (
                  <br key={i} />
                ) : (
                  <span key={i} className="block">
                    {l.kind === "cmd" && <span className="text-code-accent">$ </span>}
                    {l.text}
                  </span>
                ),
              )}
            </code>
          </pre>
          <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-muted">{moxel.snippetNote}</p>
        </Reveal>
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:col-span-7">
          {moxel.facts.map((f, i) => (
            <Reveal key={f.title} delay={0.05 * i} className="border-t border-line pt-5">
              <dt className="font-medium">{f.title}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-muted">{f.body}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function BuildsSection() {
  return (
    <section id="builds" className="wrap border-t border-line py-20 md:py-28">
      <Reveal>
        <SectionHead title="Other things I built">
          Tools I needed for my own work, a phone app, a trading experiment and a team project.
        </SectionHead>
      </Reveal>

      <div className="mt-14 grid gap-x-8 gap-y-20 md:grid-cols-12">
        <Reveal as="article" className="md:col-span-7">
          <Shot
            image={sprocket.image}
            alt={sprocket.alt}
            sizes="(min-width: 1280px) 700px, (min-width: 768px) 56vw, 92vw"
          />
          <ProjectHead name={sprocket.name} kind={sprocket.kind} />
          <p className="mt-3 max-w-[56ch] leading-relaxed text-ink-2">{sprocket.body}</p>
          <p className="mt-6 flex items-center gap-3 font-mono text-xl tracking-tight">
            <span className="text-muted">{sprocket.stat.from}</span>
            <ArrowRight size={18} strokeWidth={2} className="text-accent" aria-label="down to" />
            <span className="text-ink">{sprocket.stat.to}</span>
          </p>
          <p className="mt-2 text-sm text-muted">{sprocket.statNote}</p>
          <div className="mt-6">
            <Links links={sprocket.links} />
          </div>
        </Reveal>

        <Reveal as="article" delay={0.08} className="md:col-span-5">
          <Shot
            image={blinked.image}
            alt={blinked.alt}
            sizes="(min-width: 1280px) 500px, (min-width: 768px) 40vw, 92vw"
          />
          <ProjectHead name={blinked.name} kind={blinked.kind} />
          <p className="mt-3 leading-relaxed text-ink-2">{blinked.body}</p>
          <p className="mt-4 font-mono text-[13px] text-muted">{blinked.stack}</p>
          <div className="mt-6">
            <Links links={blinked.links} />
          </div>
        </Reveal>

        <Reveal
          as="article"
          className="grid gap-8 md:col-span-12 md:grid-cols-12 md:items-center md:gap-x-8"
        >
          <Shot
            image={trading.image}
            alt={trading.alt}
            sizes="(min-width: 1280px) 700px, (min-width: 768px) 56vw, 92vw"
            className="md:col-span-7"
          />
          <div className="md:col-span-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-2xl font-medium tracking-[-0.03em]">{trading.name}</h3>
              <span className="text-sm text-muted">{trading.kind}</span>
            </div>
            <p className="mt-3 leading-relaxed text-ink-2">{trading.body}</p>
            <dl className="mt-7 grid grid-cols-2 gap-6">
              {trading.stats.map((s) => (
                <div key={s.value}>
                  <dt className="font-mono text-3xl tracking-tight text-ink">{s.value}</dt>
                  <dd className="mt-2 text-sm leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-7 border-l-2 border-accent pl-4 text-[15px] leading-relaxed text-ink-2">
              {trading.honesty}
            </p>
            <p className="mt-5 font-mono text-[13px] text-muted">{trading.stack}</p>
            <div className="mt-6">
              <Links links={trading.links} />
            </div>
          </div>
        </Reveal>

        <Reveal as="article" className="md:col-span-5">
          <pre className="overflow-x-auto rounded-[14px] bg-code p-6 font-mono text-[13px] leading-7 text-code-ink">
            <code>
              {surf.transcript.map((l, i) => (
                <span
                  key={i}
                  className={`block ${l.kind === "cmd" && i > 0 ? "mt-3" : ""} ${
                    l.kind === "out" ? "text-code-muted" : ""
                  }`}
                >
                  {l.kind === "cmd" && <span className="text-code-accent">$ </span>}
                  {l.text}
                </span>
              ))}
            </code>
          </pre>
          <ProjectHead name={surf.name} kind={surf.kind} />
          <p className="mt-3 leading-relaxed text-ink-2">{surf.body}</p>
          <p className="mt-4 font-mono text-[13px] text-muted">{surf.stack}</p>
        </Reveal>

        <Reveal as="article" delay={0.08} className="md:col-span-7">
          <Shot
            image={wenote.image}
            alt={wenote.alt}
            sizes="(min-width: 1280px) 700px, (min-width: 768px) 56vw, 92vw"
          />
          <ProjectHead name={wenote.name} kind={wenote.kind} />
          <p className="mt-3 max-w-[60ch] leading-relaxed text-ink-2">{wenote.body}</p>
          <p className="mt-4 font-mono text-[13px] text-muted">{wenote.stack}</p>
          <div className="mt-6">
            <Links links={wenote.links} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ClientsSection() {
  return (
    <section id="clients" className="wrap border-t border-line py-20 md:py-28">
      <Reveal>
        <SectionHead title="Client work">
          Sites and web apps for businesses, from a Dubai brokerage to a Toronto rental company.
        </SectionHead>
      </Reveal>
      <div className="mt-14">
        <ClientIndex clients={clients} />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="wrap border-t border-line py-20 md:py-28">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <h2 className="max-w-[22ch] text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
            I’m Asharib, a final-year software engineering student and freelance developer in
            Lahore.
          </h2>
          <div className="mt-7 max-w-[58ch] space-y-4 text-[17px] leading-relaxed text-ink-2">
            <p>
              I take projects from the first wireframe to the deployed site: the data model, the
              backend, the pages, and the admin tools the client uses after launch.
            </p>
            <p>
              Outside client work I build my own things. Moxel takes most of my time. Sprocket
              and surf started as tools I needed: one renders short videos, the other drives a
              browser for AI agents.
            </p>
          </div>
          <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-[8rem_1fr]">
            <dt className="text-sm text-muted">Education</dt>
            <dd className="-mt-5 sm:mt-0">{about.education}</dd>
            {about.stack.map((s) => (
              <div key={s.group} className="contents">
                <dt className="text-sm text-muted">{s.group}</dt>
                <dd className="-mt-5 sm:mt-0">{s.items}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <p className="mb-4 text-sm text-muted">
            Or look around from here. Every command works.
          </p>
          <Terminal />
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection() {
  const rows = [
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { label: "Phone and WhatsApp", value: contact.phone, href: contact.phoneHref },
    { label: "GitHub", value: "a5harib", href: contact.github, external: true },
    { label: "LinkedIn", value: "asharib-hashmi", href: contact.linkedin, external: true },
  ];

  return (
    <section id="contact" className="wrap pb-20 md:pb-28">
      <div className="grid gap-12 rounded-[14px] bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
        <Reveal className="lg:col-span-5">
          <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            Have a project in mind?
          </h2>
          <p className="mt-5 max-w-[40ch] text-[17px] leading-relaxed text-ink-2">
            Tell me what you’re building. I read every message and reply by email.
          </p>
          <dl className="mt-10 space-y-5">
            {rows.map((r) => (
              <div key={r.label}>
                <dt className="text-sm text-muted">{r.label}</dt>
                <dd className="mt-1">
                  <a
                    href={r.href}
                    {...(r.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="break-all text-[17px] underline decoration-line underline-offset-[6px] transition-colors hover:decoration-accent"
                  >
                    {r.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex items-center justify-between py-8 text-sm text-muted">
        <p>© 2026 Asharib Hashmi</p>
        <a href="#top" className="transition-colors hover:text-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div id="top">
      <Nav />
      <main>
        <Hero shots={heroShots} />
        <MoxelSection />
        <BuildsSection />
        <ClientsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
