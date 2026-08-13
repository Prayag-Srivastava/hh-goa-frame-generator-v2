import { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  label?: string;
}

export function Input({ icon, label, className = "", ...p }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-yellow-sun/80">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {icon && (
          <div className="pointer-events-none absolute left-3.5 text-yellow-sun/70">
            {icon}
          </div>
        )}
        <input
          {...p}
          className={`w-full rounded-xl border border-yellow-sun/25 bg-ink/70 py-2.5 text-sm font-medium text-cream outline-none focus:border-pink-hot focus:ring-2 focus:ring-pink-hot/30 transition shadow-inner placeholder:text-cream/35 ${
            icon ? "pl-10 pr-4" : "px-4"
          } ${className}`}
        />
      </div>
    </div>
  );
}

