import type { ComponentProps } from "react";

export default function Button({
  children,
  className = "",
  type = "button",
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      {...props}
      type={type}
      className={`bg-emerald-800 text-white
        rounded-lg px-4 py-3 hover:bg-emerald-900
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}`}
    >
      {children}
    </button>
  );
}