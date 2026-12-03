import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { projects, type Project } from "../data/portfolio";
import { Mockup } from "./Mockups";

const ease = [0.22, 1, 0.36, 1] as const;

/** Mockup wrapper: slow parallax drift while scrolling, small lift on hover. */
function Preview({ kind, drift = 36 }: { kind: Project["mockup"]; drift?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [drift, -drift]);

  return (
    <div ref={ref}>
      <motion.div style={reduce ? undefined : { y }} className="transition-transform duration-500 ease-out hover:-translate-y-1">
        <Mockup kind={kind} />
      </motion.div>
    </div>
  );
}

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function Links({ p }: { p: Project }) {
  if (!p.live && !p.github) return null;
  const base =
    "inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-colors";
  return (
    <div className="flex flex-wrap gap-3">
      {p.live && (
        <a href={p.live} target="_blank" rel="noreferrer" className={`${base} bg-lime text-ink hover:bg-white`}>
          Live demo <ArrowUpRight size={16} />
        </a>
      )}
      {p.github && (
        <a href={p.github} target="_blank" rel="noreferrer" className={`${base} border border-white/25 hover:border-white`}>
         <GithubIcon /> GitHub
        </a>
      )}
    </div>
  );
}

function CaseStudy({ p, startOpen = false }: { p: Project; startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen);
  const id = `case-${p.id}`;

  return (
    <div className="border-t border-white/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="flex min-h-12 w-full items-center justify-between py-3 text-left font-display text-lg"
      >
        Case study
        <Plus size={20} className={`transition-transform duration-300 ${open ? "rotate-45 text-lime" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="overflow-hidden"
          >
            <dl className="space-y-5 pb-6 text-[0.9375rem] leading-relaxed text-white/75">
              <div>
                <dt className="meta mb-1">The problem</dt>
                <dd>{p.problem}</dd>
              </div>
              <div>
                <dt className="meta mb-1">My role</dt>
                <dd>{p.role}</dd>
              </div>
              {p.features.length > 0 && (
                <div>
                  <dt className="meta mb-1">Key features</dt>
                  <dd>
                    <ul className="space-y-1.5">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-3">
                          <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-lime" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Stack({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-white/80">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Heading({ p, index }: { p: Project; index: number }) {
  return (
    <header>
      <p className="meta">
        {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} &nbsp; {p.period}
      </p>
      <h3 className="mt-4 font-display text-display-md font-medium">{p.title}</h3>
      <p className="mt-3 max-w-xl text-lg text-white/70">{p.tagline}</p>
    </header>
  );
}

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Featured: wide preview on top, details underneath */
function Featured({ p, index }: { p: Project; index: number }) {
  return (
    <article className="border-t border-white/10 py-16 sm:py-24">
      <Reveal>
        <Heading p={p} index={index} />
      </Reveal>
      <div className="mt-12 sm:mt-16">
        <Preview kind={p.mockup} />
      </div>
      <Reveal className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-6 lg:col-span-5">
          <Stack items={p.stack} />
          <Links p={p} />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <CaseStudy p={p} startOpen />
        </div>
      </Reveal>
    </article>
  );
}

/** Split: details left, preview right */
function Split({ p, index }: { p: Project; index: number }) {
  return (
    <article className="grid items-center gap-12 border-t border-white/10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-8">
      <Reveal className="space-y-8 lg:col-span-5">
        <Heading p={p} index={index} />
        <Stack items={p.stack} />
        <Links p={p} />
        <CaseStudy p={p} />
      </Reveal>
      <div className="lg:col-span-6 lg:col-start-7">
        <Preview kind={p.mockup} drift={24} />
      </div>
    </article>
  );
}

/** Quiet: preview left and smaller, text right */
function Quiet({ p, index }: { p: Project; index: number }) {
  return (
    <article className="grid items-start gap-12 border-t border-white/10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <Preview kind={p.mockup} drift={16} />
      </div>
      <Reveal className="space-y-8 lg:col-span-6 lg:col-start-7">
        <Heading p={p} index={index} />
        <Stack items={p.stack} />
        <Links p={p} />
        <CaseStudy p={p} startOpen />
      </Reveal>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="shell">
        <div className="mb-14 sm:mb-20">
          <h2 className="font-display text-display-lg font-medium">Selected work</h2>
          <p className="mt-5 max-w-lg text-lg text-white/70">
            Three things I built or helped build, from tracking practice to shipping AI features.
          </p>
        </div>
        {projects.map((p, i) =>
          i === 0 ? <Featured key={p.id} p={p} index={i} /> : i === 1 ? <Split key={p.id} p={p} index={i} /> : <Quiet key={p.id} p={p} index={i} />
        )}
      </div>
    </section>
  );
}