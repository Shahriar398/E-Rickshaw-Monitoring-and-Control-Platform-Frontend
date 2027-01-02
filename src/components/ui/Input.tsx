"use client";

import { useId, useState, type ComponentProps } from "react";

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

  const [showPassword, setShowPassword] = useState(false);

  const isPassword = props.type === "password";

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-800"
      >
        {label}
      </label>

      <div className="relative mt-1">

        <input
          {...props}
          id={id}
          type={
            isPassword && showPassword
              ? "text"
              : props.type
          }
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`w-full rounded-lg border p-3
            text-gray-900 outline-none focus:border-emerald-700
            ${isPassword ? "pr-14" : ""}
            ${error ? "border-red-500" : "border-gray-300"}
            ${className}`}
        />

        {isPassword && (
          <button
            type="button"
            disabled={props.disabled}
            aria-controls={id}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-1 top-1/2 -translate-y-1/2 p-3 rounded-lg text-gray-500 hover:text-emerald-800 transition-colors"
          >
            <span className="sr-only">
              {showPassword ? "Hide password" : "Show password"}
            </span>

            {showPassword ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 3L21 21" />
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                <path d="M9.9 4.2A11 11 0 0 1 22 12a17 17 0 0 1-2.5 3.5" />
                <path d="M6.6 6.6A17 17 0 0 0 2 12s3.5 8 10 8a10 10 0 0 0 5.4-1.6" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 12s3.5-8 10-8 10 8 10 8-3.5 8-10 8-10-8-10-8Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        )}

      </div>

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