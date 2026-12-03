import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import GridPath from "./GridPath";
import Button from "./ui/Button";
import { profile } from "../data/portfolio";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ children, delay, className = "" }: { children: ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={`block ${className}`}
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease },
  });

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* Animated search grid, faded at the top and bottom edges */}
      <div
        className="absolute inset-0"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 14%, black 80%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 14%, black 80%, transparent 100%)",
        }}
      >
        <GridPath />
      </div>

      <div className="shell pointer-events-none relative z-10 flex flex-1 flex-col justify-between gap-10 pb-10 pt-24 sm:pt-28">
        {/* Status + coordinates */}
        <motion.div {...fade(0.9)} className="flex items-start justify-between gap-6">
          <p className="inline-flex items-center gap-2.5 text-sm text-white/80">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            {profile.status}
          </p>
          <div className="meta hidden text-right sm:block">
            <p>26.9124° N, 75.7873° E</p>
            <p>{profile.location}</p>
          </div>
        </motion.div>

        {/* Name */}
        <h1 className="font-display text-[clamp(4.5rem,21vw,20rem)] font-bold uppercase leading-[0.82] tracking-[-0.06em]">
          <Line delay={0.1}>{profile.firstName}</Line>
          <Line delay={0.22} className="md:ml-[10vw]">
            <span style={{ color: "transparent", WebkitTextStroke: "2px #fff" }}>{profile.lastName}</span>
            <span className="text-lime">.</span>
          </Line>
        </h1>

        {/* Intro, actions, current focus */}
        <div className="grid items-end gap-8 md:grid-cols-12">
          <motion.div {...fade(0.6)} className="md:col-span-6">
            <p className="font-display text-xl tracking-tight">{profile.role}</p>
            <p className="mt-2 max-w-md text-lg leading-snug text-white/70 sm:text-xl">{profile.intro}</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button href="#work">Explore my work</Button>
              <Button href="#contact" variant="secondary">
                Let’s connect
              </Button>
              <Button href={profile.resumeUrl} download variant="ghost">
                Resume
              </Button>
            </div>
          </motion.div>

          <motion.div {...fade(0.75)} className="md:col-span-4 md:col-start-9">
            <p className="meta">Currently exploring</p>
            <p className="mt-2 font-display text-2xl leading-tight tracking-tight sm:text-3xl">{profile.currentFocus}</p>
            <p className="meta mt-6">Click or tap the grid to reroute the search.</p>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator (desktop only) */}
      <div aria-hidden className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block">
        <motion.div {...fade(1.2)} className="flex flex-col items-center gap-2">
          <span className="meta">Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-white/15">
            <motion.span
              className="absolute inset-x-0 top-0 h-4 bg-lime"
              animate={reduce ? undefined : { y: ["-100%", "300%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}