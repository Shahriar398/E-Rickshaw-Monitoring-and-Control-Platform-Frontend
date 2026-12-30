"use client";

import { useId, type ComponentProps } from "react";

type InputProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  error?: string;
};

export default function Input({
  label,
  error,
  className = "",
  ...props
}: InputProps) {
  const id = useId();

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-800"
      >
        {label}
      </label>

      <input
        {...props}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-lg border p-3 mt-1
          text-gray-900 outline-none focus:border-emerald-700
          ${error ? "border-red-500" : "border-gray-300"}
          ${className}`}
      />

      {error && (
        <p
          id={`${id}-error`}
          aria-live="polite"
          className="mt-1 text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}