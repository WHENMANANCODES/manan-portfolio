import { useMemo, useState } from "react";
import { skills, dsa } from "../data/portfolio";

const ARR = [3, 8, 12, 17, 21, 26, 31, 38, 42, 47, 53, 58, 64, 71, 79, 86];
const SOFT_SKILLS = ["Leadership", "Adaptability", "Team Collaboration"];

type Step = {
  lo: number;
  hi: number;
  mid: number;
  found: boolean;
  note: string;
};

function runSearch(target: number): Step[] {
  const out: Step[] = [];
  let lo = 0;
  let hi = ARR.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const v = ARR[mid];
    if (v === target) {
      out.push({ lo, hi, mid, found: true, note: `a[${mid}] = ${v}, match.` });
      break;
    }
    if (v < target) {
      out.push({
        lo,
        hi,
        mid,
        found: false,
        note: `a[${mid}] = ${v} is less than ${target}, so lo = ${mid + 1}.`,
      });
      lo = mid + 1;
    } else {
      out.push({
        lo,
        hi,
        mid,
        found: false,
        note: `a[${mid}] = ${v} is greater than ${target}, so hi = ${mid - 1}.`,
      });
      hi = mid - 1;
    }
  }
  return out;
}

const toList = (v: unknown): string[] =>
  Array.isArray(v) ? v.map(String) : v ? [String(v)] : [];

const CODE = `int lo = 0, hi = n - 1;
while (lo <= hi) {
  int mid = lo + (hi - lo) / 2;
  if (a[mid] == target) return mid;
  if (a[mid] < target) lo = mid + 1;
  else hi = mid - 1;
}
return -1;`;

function BinarySearchDemo() {
  const [target, setTarget] = useState(47);
  const [stepIdx, setStepIdx] = useState(-1);

  const steps = useMemo(() => runSearch(target), [target]);
  const current = stepIdx >= 0 ? steps[stepIdx] : null;
  const done = current !== null && current.found;
  const targetIdx = ARR.indexOf(target);

  const pick = (v: number) => {
    setTarget(v);
    setStepIdx(-1);
  };

  const next = () => {
    if (!done) setStepIdx((i) => Math.min(i + 1, steps.length - 1));
  };

  const cellClass = (i: number) => {
    const base =
      "h-11 rounded-sm border font-mono text-[13px] transition-colors duration-200 motion-reduce:transition-none sm:h-12";
    const inRange = current === null || (i >= current.lo && i <= current.hi);
    const isMid = current !== null && i === current.mid;
    const isFound = isMid && current !== null && current.found;

    if (isFound) return `${base} border-lime bg-lime text-graphite`;
    if (isMid) return `${base} border-ivory bg-ivory text-graphite`;
    if (!inRange) return `${base} border-white/5 text-muted/40`;
    if (i === targetIdx) return `${base} border-cobalt text-ivory`;
    return `${base} border-white/20 text-ivory hover:border-ivory/60`;
  };

  let log: string;
  if (current === null) {
    log = `Target is ${target}. Press Step and watch the search range halve each time. Or click any number to change the target.`;
  } else if (done) {
    log = `Found ${target} at index ${current.mid} in ${stepIdx + 1} steps. A linear scan would take ${targetIdx + 1}.`;
  } else {
    log = `Step ${stepIdx + 1}: ${current.note}`;
  }

  return (
    <div className="border border-white/10 bg-surface p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl text-ivory">Binary search, stepped</h3>
        <span className="meta">Illustrative demo, runs in your browser</span>
      </div>

      <div className="grid grid-cols-8 gap-1.5" role="group" aria-label="Sorted array. Click a number to set the target.">
        {ARR.map((v, i) => (
          <button
            key={v}
            type="button"
            onClick={() => pick(v)}
            aria-label={`Set target to ${v}`}
            aria-pressed={v === target}
            className={cellClass(i)}
          >
            {v}
          </button>
        ))}
      </div>

      <p
        className="mt-5 min-h-[3.25rem] font-mono text-[13px] leading-relaxed text-ivory/80"
        aria-live="polite"
      >
        {log}
      </p>

      <div className="mt-4 flex gap-3">
        <button
          type="button"
          onClick={next}
          disabled={done}
          className="rounded-full bg-lime px-5 py-2 font-mono text-[13px] text-graphite transition-opacity disabled:opacity-40"
        >
          {current === null ? "Step" : done ? "Done" : "Next step"}
        </button>
        <button
          type="button"
          onClick={() => setStepIdx(-1)}
          className="rounded-full border border-white/20 px-5 py-2 font-mono text-[13px] text-ivory hover:border-ivory/60"
        >
          Reset
        </button>
      </div>

      <pre className="mt-6 overflow-x-auto border-t border-white/10 pt-5 font-mono text-[12.5px] leading-relaxed text-muted">
        <code>{CODE}</code>
      </pre>
    </div>
  );
}

export default function Skills() {
  const platforms = toList(dsa.platforms).join(" and ");
  const topics = toList(dsa.topics);
  const philosophy = dsa.philosophy ? String(dsa.philosophy) : "";

  return (
    <section id="skills" className="border-t border-white/10 bg-ink py-24 md:py-32">
      <div className="shell">
        <div className="max-w-2xl">
          <h2 className="font-display text-display-md text-ivory">Skills</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">
            The tools I work with, grouped by where they sit in the stack.
          </p>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.group}>
              <h3 className="mb-4 font-display text-xl text-ivory">{group.group}</h3>
              <ul>
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-t border-white/10 py-2.5 text-[15px] text-ivory/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="meta mt-12">Also: {SOFT_SKILLS.join(" / ")}</p>

        <div
          id="problem-solving"
          className="mt-24 grid gap-12 border-t border-white/10 pt-16 lg:grid-cols-12 lg:gap-14"
        >
          <div className="lg:col-span-5">
            <h2 className="font-display text-display-md text-ivory">Problem solving</h2>

            <p className="mt-8 font-display text-display-lg leading-none text-ivory">
              {dsa.solved}
            </p>
            <p className="mt-3 text-[15px] text-muted">
              DSA problems solved{platforms ? ` on ${platforms}` : ""}, written in{" "}
              {dsa.language}.
            </p>

            {topics.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] text-ivory/85">
                {topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}

            {philosophy && (
              <p className="mt-8 max-w-md text-[16px] leading-relaxed text-ivory/80">
                {philosophy}
              </p>
            )}
          </div>

          <div className="lg:col-span-7">
            <BinarySearchDemo />
          </div>
        </div>
      </div>
    </section>
  );
}