import { useState } from "react";
const level = (i: number) => (i * 7 + 3) % 5; // fixed pattern, not real data
const shades = ["bg-white/5", "bg-lime/20", "bg-lime/40", "bg-lime/70", "bg-lime"];

export function DashboardMockup() {
  const topics = [
    { name: "Arrays", w: "82%" },
    { name: "Trees", w: "56%" },
    { name: "Recursion", w: "68%" },
    { name: "Greedy", w: "38%" },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-surface shadow-2xl shadow-black/40">
      {/* Browser bar */}
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="meta ml-3 truncate rounded bg-white/5 px-3 py-0.5">dsa-prep-dashboard</span>
      </div>

      <div className="grid grid-cols-[3.25rem_1fr] sm:grid-cols-[9rem_1fr]">
        {/* Sidebar */}
        <aside className="space-y-2 border-r border-white/10 p-3 sm:p-4">
          {["Dashboard", "Problems", "Analytics"].map((item, i) => (
            <div
              key={item}
              className={`truncate rounded-md px-2 py-1.5 text-xs ${i === 0 ? "bg-white/10 text-white" : "text-muted"}`}
            >
              <span className="sm:hidden">{item[0]}</span>
              <span className="hidden sm:inline">{item}</span>
            </div>
          ))}
        </aside>

        {/* Main */}
        <div className="space-y-4 p-4 sm:p-6">
          <div className="grid grid-cols-3 gap-3">
            {["Problems logged", "Current streak", "Topics covered"].map((label, i) => (
              <div key={label} className="rounded-lg border border-white/10 p-3">
                <p className="truncate text-[0.65rem] text-muted sm:text-xs">{label}</p>
                <div className={`mt-3 h-4 w-2/3 rounded ${i === 1 ? "bg-lime" : "bg-white/15"}`} />
              </div>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-5">
            {/* Streak calendar */}
            <div className="rounded-lg border border-white/10 p-3 md:col-span-3">
              <p className="text-xs text-muted">Streak</p>
              <div className="mt-3 grid grid-flow-col grid-rows-5 gap-1.5">
                {Array.from({ length: 60 }, (_, i) => (
                  <span key={i} className={`aspect-square rounded-[3px] ${shades[level(i)]}`} />
                ))}
              </div>
            </div>

            {/* Topic bars */}
            <div className="rounded-lg border border-white/10 p-3 md:col-span-2">
              <p className="text-xs text-muted">Topic-wise</p>
              <div className="mt-3 space-y-3">
                {topics.map((t) => (
                  <div key={t.name}>
                    <p className="mb-1 text-[0.65rem] text-white/70 sm:text-xs">{t.name}</p>
                    <div className="h-1.5 rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-cobalt" style={{ width: t.w }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Difficulty split */}
          <div className="rounded-lg border border-white/10 p-3">
            <p className="text-xs text-muted">Difficulty</p>
            <div className="mt-3 flex h-2 overflow-hidden rounded-full">
              <span className="w-[45%] bg-lime/80" />
              <span className="w-[35%] bg-cobalt" />
              <span className="w-[20%] bg-white/30" />
            </div>
            <div className="mt-2 flex gap-4 text-[0.65rem] text-muted sm:text-xs">
              <span>Easy</span>
              <span>Medium</span>
              <span>Hard</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function StudioMockup() {
  const platforms = ["Instagram", "LinkedIn", "Twitter"] as const;
  const [active, setActive] = useState<(typeof platforms)[number]>("Instagram");

  // Caption length differs per platform. These are layout skeletons, not real output.
  const lines: Record<string, string[]> = {
    Instagram: ["w-full", "w-11/12", "w-2/3"],
    LinkedIn: ["w-full", "w-full", "w-11/12", "w-full", "w-1/2"],
    Twitter: ["w-full", "w-3/4"],
  };
  const bars = [8, 14, 10, 20, 12, 24, 16, 9, 22, 13, 18, 8, 15, 21, 11, 17, 9, 14];

  return (
    <div className="rounded-xl border border-white/10 bg-surface/40 px-4 py-10 sm:py-12">
      <div className="mx-auto w-full max-w-[17rem] overflow-hidden rounded-[2rem] border border-white/15 bg-ink p-3 shadow-2xl shadow-black/50">
        <div className="mx-auto mb-3 h-1 w-16 rounded-full bg-white/15" />

        {/* Uploaded image area */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-cobalt/50 via-surface to-lime/30">
          <div className="absolute bottom-3 left-3 rounded-full bg-ink/70 px-2.5 py-1 font-mono text-[0.65rem] text-white/80">
            Image analysed
          </div>
        </div>

        {/* Platform tabs */}
        <div role="tablist" aria-label="Platform" className="mt-4 flex gap-1 rounded-full bg-white/5 p-1">
          {platforms.map((p) => (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={active === p}
              onClick={() => setActive(p)}
              className={`flex-1 rounded-full px-2 py-1.5 text-[0.7rem] transition-colors ${
                active === p ? "bg-lime font-medium text-ink" : "text-muted hover:text-white"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Caption + hashtags */}
        <div className="mt-4 space-y-2">
          {lines[active].map((w, i) => (
            <div key={`${active}-${i}`} className={`h-2 rounded bg-white/15 ${w}`} />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {[10, 14, 12].map((w, i) => (
            <span key={i} className="h-4 rounded-full bg-cobalt/30" style={{ width: `${w * 4}px` }} />
          ))}
        </div>

        {/* Soundtrack preview */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 p-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lime">
            <span className="ml-0.5 h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-ink" />
          </span>
          <div className="flex h-6 flex-1 items-center gap-[3px]" aria-hidden>
            {bars.map((h, i) => (
              <span key={i} className="w-[3px] rounded-full bg-white/40" style={{ height: `${h}px` }} />
            ))}
          </div>
          <span className="font-mono text-[0.65rem] text-muted">0:30</span>
        </div>
      </div>
      <p className="meta mt-6 text-center">Illustrative preview. Replace with a real screenshot.</p>
    </div>
  );
}

export function HackathonMockup() {
  const total = 270;
  return (
    <div className="rounded-xl border border-white/10 bg-surface p-5 sm:p-7">
      <p className="font-display text-2xl tracking-tight sm:text-3xl">Smart India Hackathon 2025</p>
      <p className="meta mt-1">Prelims round</p>

      <div className="mt-6 grid grid-cols-[repeat(30,minmax(0,1fr))] gap-[3px] sm:gap-1" role="img" aria-label="Ranked 7th out of more than 270 teams">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`aspect-square rounded-full ${i === 6 ? "scale-150 bg-lime" : "bg-white/15"}`} />
        ))}
      </div>

      <dl className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
        <div>
          <dt className="meta">Rank</dt>
          <dd className="mt-1">7th out of 270+ teams</dd>
        </div>
        <div>
          <dt className="meta">Recognition</dt>
          <dd className="mt-1">4th Appreciation Prize</dd>
        </div>
      </dl>
    </div>
  );
}

/** Stand-in until the real mockup (Step B) or a screenshot is added. */
export function PreviewPlaceholder({ label }: { label: string }) {
  return (
    <div className="grid aspect-[16/10] place-items-center rounded-xl border border-dashed border-white/20 bg-surface/50 p-6 text-center">
      <p className="meta max-w-[18rem]">{label}</p>
    </div>
  );
}

export function Mockup({ kind }: { kind: "dashboard" | "studio" | "hackathon" }) {
  if (kind === "dashboard") return <DashboardMockup />;
  if (kind === "studio") return <StudioMockup />;
  return <HackathonMockup />;
}