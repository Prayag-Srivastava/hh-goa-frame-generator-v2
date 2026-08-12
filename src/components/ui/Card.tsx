import { ReactNode } from "react";

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={
        "glass-goa rounded-3xl p-5 border border-yellow-sun/25 shadow-xl backdrop-blur-md " +
        className
      }
    >
      {children}
    </div>
  );
}
