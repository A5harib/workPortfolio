import { ArrowUpRight } from "lucide-react";
import Terminal from "@/components/Terminal";
import ContactForm from "@/components/ContactForm";
import { profile, projects, skills } from "@/lib/content";

const container = "mx-auto w-full max-w-6xl px-5 md:px-8";

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur">
      <div className={`${container} flex h-16 items-center justify-between`}>
        <a href="#top" className="font-semibold tracking-tight">
          {profile.name}
        </a>
        <nav className="flex items-center gap-5 text-sm text-[var(--muted)] sm:gap-7">
          <a href="#work" className="hover:text-[var(--fg)]">Work</a>
          <a href="#stack" className="hidden hover:text-[var(--fg)] sm:inline">Stack</a>
          <a href="#about" className="hidden hover:text-[var(--fg)] sm:inline">About</a>
          <a href="#contact" className="text-[var(--fg)] underline decoration-[var(--line)] underline-offset-4 hover:decoration-[var(--fg)]">
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`${container} grid grid-cols-1 items-center gap-12 pb-24 pt-16 md:pt-24 lg:grid-cols-12`}>
      <div className="lg:col-span-6">
        <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
          Available for freelance work
        </p>
        <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
          I build fast, well-made websites.
        </h1>
        <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-[var(--muted)]">
          Full-stack developer in Lahore, building sites and web apps with Next.js, React and Convex.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            className="rounded-lg bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-85 active:scale-[0.98]"
          >
            Get in touch
          </a>
          <a
            href="#work"
            className="rounded-lg border border-[var(--line)] px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--fg)] active:scale-[0.98]"
          >
            See my work
          </a>
        </div>
      </div>

      <div className="lg:col-span-6">
        <Terminal />
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className={`${container} scroll-mt-20 py-20`}>
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Selected work</h2>

      <ul className="mt-10 border-b border-[var(--line)]">
        {projects.map((p) => (
          <li key={p.slug} className="border-t border-[var(--line)]">
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="group grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <h3 className="flex items-center gap-1.5 text-lg font-medium">
                  {p.title}
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.75}
                    className="text-[var(--muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                  />
                </h3>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {p.kind}
                  {p.location ? `, ${p.location}` : ""}
                </p>
              </div>
              <p className="max-w-[60ch] leading-relaxed text-[var(--muted)] transition-colors group-hover:text-[var(--fg)] md:col-span-5">
                {p.description}
              </p>
              <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs leading-6 text-[var(--muted)] md:col-span-3 md:justify-end">
                {p.tech.map((t) => (
                  <li key={t} className="whitespace-nowrap">{t}</li>
                ))}
              </ul>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack" className={`${container} scroll-mt-20 py-20`}>
      <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">What I work with</h2>
      <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <h3 className="text-sm font-medium">{group}</h3>
            <ul className="mt-3 space-y-1.5 text-[var(--muted)]">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const facts = [
    ["Experience", "3+ years of client work"],
    ["Education", "BS Software Engineering, University of Central Punjab"],
    ["Interests", "API security, data flow in full-stack apps"],
    ["Based in", profile.location],
  ];

  return (
    <section id="about" className={`${container} scroll-mt-20 py-20`}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">About</h2>
          <div className="mt-6 max-w-[60ch] space-y-4 text-lg leading-relaxed text-[var(--muted)]">
            <p>
              I work mostly with small businesses and startups that need a site or app that loads fast,
              holds up under real traffic and is easy for their team to update.
            </p>
            <p>
              I studied software engineering with a focus on architecture, databases and security, and
              that still shapes how I build: simple data models, clear code, and pages that don&apos;t
              make people wait.
            </p>
          </div>
        </div>
        <dl className="space-y-5 lg:col-span-5 lg:pt-14">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="text-sm text-[var(--muted)]">{k}</dt>
              <dd className="mt-0.5">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className={`${container} scroll-mt-20 py-20`}>
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Get in touch</h2>
        <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
          Tell me a bit about the project. You can also email me at{" "}
          <a href={`mailto:${profile.email}`} className="text-[var(--fg)] underline underline-offset-4 decoration-[var(--line)] hover:decoration-[var(--fg)]">
            {profile.email}
          </a>
          .
        </p>
        <div className="mt-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className={`${container} flex flex-col gap-4 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between`}>
        <p>© 2026 {profile.name}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={`mailto:${profile.email}`} className="hover:text-[var(--fg)]">Email</a>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="hover:text-[var(--fg)]">{profile.phone}</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-[var(--fg)]">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--fg)]">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
