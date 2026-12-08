import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Code, Copy, Download } from "lucide-react";
import { links, profile } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";

const ease = [0.22, 1, 0.36, 1] as const;

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Fallback for browsers without the async clipboard API
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <a
        href={`mailto:${profile.email}`}
        className="block break-words font-display text-[clamp(1.5rem,4.2vw,3.25rem)] font-medium leading-tight tracking-tight underline decoration-graphite/25 underline-offset-8 transition-colors hover:decoration-graphite"
      >
        {profile.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-graphite/30 px-5 text-sm transition-colors hover:border-graphite hover:bg-graphite hover:text-ivory"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? "Copied" : "Copy email"}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
}

function LinkRow({ href, icon, label, external = true, download = false }: {
  href: string;
  icon: ReactNode;
  label: string;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        download={download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="group flex min-h-14 items-center justify-between border-b border-graphite/20 py-3 transition-colors hover:text-graphite"
      >
        <span className="flex items-center gap-3 text-lg">
          {icon}
          {label}
        </span>
        <ArrowUpRight size={18} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </li>
  );
}

function MessageForm() {
  const [status, setStatus] = useState<"idle" | "opened">("idle");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Portfolio message from ${name}`;
    const body = `${message}\r\n\r\n${name}\r\n${from}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("opened");
  };

  const field =
    "mt-2 w-full border-0 border-b border-graphite/30 bg-transparent px-0 py-3 text-lg text-graphite placeholder:text-graphite/40 focus:border-graphite focus:outline-none focus:ring-0";

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div>
        <label htmlFor="c-name" className="font-mono text-xs text-graphite/70 sm:text-[0.8125rem]">
          Your name
        </label>
        <input id="c-name" name="name" type="text" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="c-email" className="font-mono text-xs text-graphite/70 sm:text-[0.8125rem]">
          Your email
        </label>
        <input id="c-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="c-message" className="font-mono text-xs text-graphite/70 sm:text-[0.8125rem]">
          What are you working on?
        </label>
        <textarea id="c-message" name="message" required rows={4} className={`${field} resize-none`} />
      </div>

      <div>
        <button
          type="submit"
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-graphite px-7 text-sm font-medium text-ivory transition-colors hover:bg-black"
        >
          Open in my email app <ArrowUpRight size={16} />
        </button>
        <p className="mt-4 max-w-sm text-sm text-graphite/70" role="status" aria-live="polite">
          {status === "opened"
            ? `Your email app should open with the message ready to send. Nothing is sent until you press send there. If it didn't open, copy my address above: ${profile.email}.`
            : "This opens your email app with the message filled in. It doesn't send anything by itself."}
        </p>
      </div>
    </form>
  );
}

export default function Contact() {
  const reduce = useReducedMotion();
  const reveal = {
    initial: reduce ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, ease },
  } as const;

  return (
    <section
      id="contact"
      className="bg-ivory py-24 text-graphite sm:py-32 lg:py-40 [&_*:focus-visible]:outline-graphite"
    >
      <div className="shell">
        <motion.h2 {...reveal} className="max-w-5xl font-display text-display-lg font-medium">
          Have an interesting problem?
          <br />
          <span className="outline-text">Let's build something.</span>
        </motion.h2>

        <div className="mt-16 grid gap-16 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <motion.div {...reveal} className="lg:col-span-6">
            <CopyEmail />

            <ul className="mt-14 border-t border-graphite/20">
              {links.github && <LinkRow href={links.github} icon={<GithubIcon />} label="GitHub" />}
              {links.linkedin && <LinkRow href={links.linkedin} icon={<LinkedinIcon />} label="LinkedIn" />}
              {links.leetcode && <LinkRow href={links.leetcode} icon={<Code size={18} />} label="LeetCode" />}
              <LinkRow href={profile.resumeUrl} icon={<Download size={18} />} label="Download resume" external={false} download />
            </ul>
          </motion.div>

          <motion.div {...reveal} className="lg:col-span-5 lg:col-start-8">
            <MessageForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
