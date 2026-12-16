import "./_group.css";
import "./_bold.css";
import { useEffect, useState, type ReactNode } from "react";
import AmbassadorChat from "./_Ambassador";
import { ArrowDownToLine, ArrowUpRight, Linkedin, Github, MessageSquareText, Sun, Moon, Layers3, Gauge, Users } from "lucide-react";

const RESUME = "/Shailaja-S-Resume.pdf";
const LINKEDIN = "https://www.linkedin.com/in/shailaja-s-32075026a/";
const GITHUB = "https://github.com/Shailaja362";

const nav = [
  ["proof", "Proof"],
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["skills", "Skills"],
  ["education", "Education"],
  ["contact", "Contact"],
];

const projects = [
  {
    name: "B2B & B2C E-Commerce Platform",
    domain: "Commerce",
    stack: ["Laravel", "MySQL", "React/Angular", "REST APIs", "JWT"],
    did: "Built catalog, search, cart, checkout, payments and order tracking, plus admin management for products, inventory and orders.",
    result: "Delivered retail and wholesale ordering, including customer-group pricing, bulk orders and MOQ rules.",
  },
  {
    name: "PhD / Research Application Portal",
    domain: "Research admissions",
    stack: ["Angular", "Node.js", "Express", "MongoDB", "Razorpay"],
    did: "Built applicant registration, proposal and document submission tracking, Razorpay receipts, and role-based dashboards for applicants, reviewers and admins.",
    result: "Enabled application review, evaluation and shortlisting with role-controlled access.",
  },
  {
    name: "Subscription Milk & Grocery Delivery Platform",
    domain: "Subscriptions",
    stack: ["Laravel", "MySQL", "JWT", "AWS S3", "Google Maps"],
    did: "Built subscriptions, recurring orders, scheduling, secure APIs, RBAC, notifications and storage.",
    result: "Enabled recurring orders and scheduled delivery.",
  },
  {
    name: "Examination Management Portal (COE)",
    domain: "Exams",
    stack: ["Laravel", "MySQL", "JWT", "OAuth", "MFA"],
    did: "Built exam fees, timetables, hall tickets, planning, marks normalization, secure result publishing and transcripts.",
    result: "About 60% less manual processing effort.",
    metric: true,
  },
  {
    name: "NASA – Student Event Management System",
    domain: "Events",
    stack: ["Angular", "Node.js", "Cashfree", "GitHub Actions"],
    did: "Built event registration, online payments, attendance, certificates and role-based dashboards.",
    result: "Automated CI/CD deployments.",
  },
];

const skills: [string, string[]][] = [
  ["Backend", ["PHP", "Laravel", "Node.js", "Express", "REST"]],
  ["Frontend", ["Angular", "React", "JavaScript", "TypeScript", "jQuery", "HTML", "CSS", "Bootstrap"]],
  ["Databases", ["MySQL", "PostgreSQL", "MongoDB", "Redis"]],
  ["DevOps & Cloud", ["Docker", "AWS", "GitHub Actions", "Jenkins", "Nginx", "Linux"]],
  ["Security", ["JWT", "OAuth", "MFA", "RBAC"]],
];

function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">
      {n} / {children}
    </p>
  );
}

function ExtLink({ href, children, id }: { href: string; children: ReactNode; id: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" data-testid={id}
      className="group inline-flex items-center gap-2 rounded-md border border-primary/25 px-4 py-2.5 font-medium transition-colors hover:bg-primary hover:text-primary-foreground">
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}

function Download({ id }: { id: string }) {
  return (
    <a href={RESUME} download data-testid={id}
      className="group inline-flex items-center gap-2 rounded-md border border-primary/25 px-4 py-2.5 font-medium transition-opacity hover:opacity-75">
      <ArrowDownToLine className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden />
      Download resume <span className="text-xs opacity-70">(PDF)</span>
    </a>
  );
}

export default function Bold() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="portfolio-bold min-h-[100dvh]" data-theme={dark ? "dark" : "light"}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
          <a href="#top" className="shrink-0 font-bold tracking-tight" data-testid="link-home">
            Shailaja S<span className="text-accent">.</span>
          </a>
          <a href="#ask" data-testid="link-nav-ask"
            className="ml-auto inline-flex min-h-10 items-center gap-2 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 md:order-last md:ml-0">
            <MessageSquareText className="h-4 w-4" aria-hidden />
            Ask about Shailaja
          </a>
          <button type="button" className="bold-theme-toggle" onClick={() => setDark((value) => !value)}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} data-testid="button-theme-toggle">
            {dark ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
            <span>{dark ? "Light theme" : "Dark theme"}</span>
          </button>
          <nav aria-label="Sections" className="-mx-2 order-last flex w-full gap-1 overflow-x-auto text-sm md:order-none md:mx-0 md:w-auto md:flex-1">
            {nav.map(([id, l]) => (
              <a key={id} href={`#${id}`} data-testid={`link-nav-${id}`}
                className="inline-flex min-h-10 items-center whitespace-nowrap rounded px-2 text-muted-foreground transition-colors hover:text-foreground">
                {l}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="relative overflow-hidden bg-primary text-primary-foreground">
          <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full border-[48px] border-accent/30 md:-right-24 md:-top-24 md:border-accent/80" />
          <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
            <p className="rise font-mono text-xs uppercase tracking-[0.25em] text-primary-foreground/70">Full Stack Developer</p>
            <h1 className="rise mt-4 text-6xl font-extrabold leading-[0.9] tracking-tight md:text-8xl" style={{ animationDelay: "80ms" }}>
              Shailaja S
            </h1>
            <p className="rise mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl" style={{ animationDelay: "160ms" }}>
              Full Stack Developer with 4.5+ years of experience building, deploying and supporting scalable, secure web applications.
            </p>
            <div className="rise mt-8 [&_a.border]:border-primary-foreground/30 [&_a.border:hover]:bg-primary-foreground [&_a.border:hover]:text-primary" style={{ animationDelay: "240ms" }}>
              <div className="flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 py-2.5 font-semibold text-accent-foreground transition-opacity hover:opacity-90" data-testid="link-explore-projects">
                  Explore projects <ArrowDownToLine className="h-4 w-4" aria-hidden />
                </a>
                <a href="#contact" className="bold-contact-action" data-testid="link-contact-hero">
                  Contact me <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
                <a href="#ask" className="inline-flex min-h-11 items-center gap-2 rounded-md border px-4 py-2.5 font-medium transition-colors" data-testid="link-ask-hero">
                  <MessageSquareText className="h-4 w-4" aria-hidden /> Ask about my experience
                </a>
              </div>
              <div className="mt-5 flex flex-wrap gap-3 text-sm text-primary-foreground/85">
                <ExtLink href={LINKEDIN} id="link-linkedin-hero"><Linkedin className="h-4 w-4" aria-hidden />LinkedIn</ExtLink>
                <ExtLink href={GITHUB} id="link-github-hero"><Github className="h-4 w-4" aria-hidden />GitHub</ExtLink>
                <Download id="button-download-hero" />
              </div>
            </div>
          </div>
        </section>

        {/* Proof */}
        <section id="proof" className="mx-auto max-w-6xl px-5 py-20">
          <Label n="01">Evidence</Label>
          <h2 className="reveal text-3xl font-bold tracking-tight md:text-5xl">Three things to remember about me</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-[1.3fr_1fr_1fr]">
            <article className="reveal bg-card p-7" data-testid="card-proof-systems">
              <Layers3 className="bold-proof-icon" aria-hidden />
              <p className="text-7xl font-extrabold text-primary">8+</p>
              <p className="mt-2 text-lg font-semibold">production systems delivered end to end</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {["Commerce", "Subscriptions", "Research admissions", "Events", "Exams", "Inventory / POS", "ERP / LMS"].map((d) => (
                  <li key={d} className="rounded-full bg-secondary px-2.5 py-1 font-mono text-xs">{d}</li>
                ))}
              </ul>
            </article>
            <article className="reveal bg-card p-7" style={{ transitionDelay: "100ms" }} data-testid="card-proof-automation">
              <Gauge className="bold-proof-icon" aria-hidden />
              <p className="text-7xl font-extrabold text-accent">~60%</p>
              <p className="mt-2 text-lg font-semibold">less manual processing effort</p>
              <p className="mt-3 text-muted-foreground">Automated mark conversion, normalization and transcripts in exam management.</p>
            </article>
            <article className="reveal bg-card p-7" style={{ transitionDelay: "200ms" }} data-testid="card-proof-team">
              <Users className="bold-proof-icon" aria-hidden />
              <p className="text-7xl font-extrabold text-primary">5</p>
              <p className="mt-2 text-lg font-semibold">member team led</p>
              <p className="mt-3 text-muted-foreground">POS, HRM, Product and Quotation modules, from requirement analysis to deployment.</p>
            </article>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-y bg-secondary/40">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <Label n="02">Selected work</Label>
            <h2 className="reveal text-3xl font-bold tracking-tight md:text-5xl">Systems, in order of relevance</h2>
            <ol className="mt-10 space-y-4">
              {projects.map((p, i) => (
                <li key={p.name} className="reveal group rounded-xl border bg-card p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_-18px_hsl(192_62%_20%/0.5)] md:grid md:grid-cols-[4rem_1fr_1fr] md:gap-8 md:p-8" data-testid={`card-project-${i + 1}`}>
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{p.domain}</p>
                    <h3 className="mt-1 text-2xl font-bold leading-tight">{p.name}</h3>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => <li key={s} className="rounded border px-2 py-0.5 font-mono text-xs">{s}</li>)}
                    </ul>
                  </div>
                  <div className="mt-5 space-y-4 md:mt-0">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">What I did</p>
                      <p className="mt-1 leading-relaxed">{p.did}</p>
                    </div>
                    <div className="border-l-2 border-accent pl-3">
                      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Result</p>
                      <p className={`mt-1 leading-relaxed ${p.metric ? "font-bold text-accent" : "font-medium"}`}>{p.result}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mx-auto max-w-6xl px-5 py-20">
          <Label n="03">Experience</Label>
          <h2 className="reveal text-3xl font-bold tracking-tight md:text-5xl">Where the work happened</h2>
          <div className="mt-10 space-y-10">
            {[
              { co: "RankYouHigher", dates: "2025 – Present", roles: [["Full Stack Developer", "2025 – Present"]] },
              { co: "SAARC Masts Tech Pvt Ltd", dates: "Sep 2023 – Present", roles: [
                ["Associate Developer — COE", "Jan 2025 – Present"],
                ["Associate Developer — IMS", "Aug 2024 – Jan 2025"],
                ["Junior Associate Developer — College ERP/LMS", "Sep 2023 – Aug 2024"],
              ] },
              { co: "eSales Technologies Pvt Ltd", dates: "Apr 2022 – Aug 2023", roles: [
                ["Trainee Software Engineer — SchoolSoft ERP", "Nov 2022 – Aug 2023"],
                ["Trainee Software Engineer — Payment CRM", "Apr – Oct 2022"],
              ] },
            ].map((e, i) => (
              <div key={e.co} className="reveal grid gap-4 border-t pt-6 md:grid-cols-[1fr_2fr]" data-testid={`row-experience-${i}`}>
                <div>
                  <h3 className="text-xl font-bold">{e.co}</h3>
                  <p className="font-mono text-sm text-muted-foreground">{e.dates}</p>
                </div>
                <ul className="space-y-3">
                  {e.roles.map(([r, d]) => (
                    <li key={r} className="flex flex-col justify-between gap-1 border-l-2 border-primary/20 pl-4 transition-colors hover:border-accent sm:flex-row sm:items-baseline">
                      <span className="font-medium">{r}</span>
                      <span className="font-mono text-xs text-muted-foreground">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="bg-primary text-primary-foreground">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">04 / Toolkit</p>
            <h2 className="reveal text-3xl font-bold tracking-tight md:text-5xl">Skills</h2>
            <dl className="mt-10 divide-y divide-primary-foreground/15">
              {skills.map(([k, v]) => (
                <div key={k} className="reveal grid gap-3 py-5 md:grid-cols-[12rem_1fr]">
                  <dt className="font-mono text-sm text-primary-foreground/70">{k}</dt>
                  <dd className="flex flex-wrap gap-2">
                    {v.map((s) => <span key={s} className="rounded border border-primary-foreground/25 px-2.5 py-1 text-sm transition-colors hover:bg-primary-foreground hover:text-primary">{s}</span>)}
                  </dd>
                </div>
              ))}
              <div className="reveal grid gap-3 py-5 md:grid-cols-[12rem_1fr]">
                <dt className="font-mono text-sm text-primary-foreground/70">Currently learning</dt>
                <dd className="flex flex-wrap gap-2">
                  {["Terraform", "Kubernetes", "AWS Networking"].map((s) => <span key={s} className="rounded border border-dashed border-accent px-2.5 py-1 text-sm">{s} <span className="font-mono text-xs text-accent">(learning)</span></span>)}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="mx-auto max-w-6xl px-5 py-20">
          <Label n="05">Education</Label>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              ["Full-Stack Software Engineering Program", "Mailam Engineering College", "2021 – 2022"],
              ["B.Sc. Physics", "Jawaharlal Nehru College for Women", "2019 – 2021"],
            ].map(([d, s, y]) => (
              <div key={d} className="reveal rounded-xl border bg-card p-6">
                <p className="font-mono text-xs text-accent">{y}</p>
                <h3 className="mt-2 text-xl font-bold">{d}</h3>
                <p className="text-muted-foreground">{s}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <Label n="06">Contact</Label>
            <h2 className="reveal max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              Building commerce, education or subscription systems? <span className="text-accent">Let's talk.</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExtLink href={LINKEDIN} id="link-linkedin-contact"><Linkedin className="h-4 w-4" aria-hidden />Connect on LinkedIn</ExtLink>
              <ExtLink href={GITHUB} id="link-github-contact"><Github className="h-4 w-4" aria-hidden />GitHub</ExtLink>
              <Download id="button-download-contact" />
            </div>
          </div>
        </section>

        <AmbassadorChat />
      </main>
      <footer className="border-t py-6 text-center font-mono text-xs text-muted-foreground">Shailaja S — Full Stack Developer</footer>
    </div>
  );
}
