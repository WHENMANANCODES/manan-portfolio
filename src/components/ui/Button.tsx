import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

const styles = {
  primary: "bg-lime text-ink hover:bg-white",
  secondary: "border border-white/25 text-white hover:border-white hover:bg-white/5",
  ghost: "text-muted underline decoration-white/20 underline-offset-4 hover:text-white",
};

export default function Button({ variant = "primary", className = "", ...rest }: Props) {
  return (
    <a
      {...rest}
      className={`pointer-events-auto inline-flex min-h-11 items-center justify-center rounded-full px-6 text-sm font-medium transition-all duration-200 ease-out active:scale-[0.98] ${styles[variant]} ${className}`}
    />
  );
}