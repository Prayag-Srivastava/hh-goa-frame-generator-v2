import { InputHTMLAttributes } from "react";

export function Input(p: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...p}
      className={
        "w-full rounded-2xl border border-yellow-sun/20 bg-ink/60 px-4 py-3 text-sm font-medium text-cream outline-none focus:border-pink-hot focus:ring-2 focus:ring-pink-hot/30 transition shadow-sm placeholder:text-cream/40 " +
        (p.className || "")
      }
    />
  );
}
