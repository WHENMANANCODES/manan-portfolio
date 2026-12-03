import { motion, useReducedMotion } from "framer-motion";
import { about } from "../data/portfolio";

export default function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="bg-ivory py-24 text-graphite sm:py-32 lg:py-40">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Statement: stays in view while the text scrolls on desktop */}
        <div className="lg:col-span-6">
          <motion.h2
            className="font-display text-display-lg font-medium lg:sticky lg:top-28"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {about.statement}
          </motion.h2>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <div className="space-y-6 text-lg leading-relaxed sm:text-xl">
            {about.paragraphs.map((p) => (
              <p key={p} className="max-w-[34rem]">
                {p}
              </p>
            ))}
          </div>

          <dl className="mt-14 border-t border-graphite/20">
            {about.facts.map((f) => (
              <div key={f.label} className="grid gap-1 border-b border-graphite/20 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                <dt className="font-mono text-xs text-graphite/60 sm:pt-1 sm:text-[0.8125rem]">{f.label}</dt>
                <dd className="text-base">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}