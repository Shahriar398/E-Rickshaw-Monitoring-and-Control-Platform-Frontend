"use client";

import Link from "next/link";

export default function ErrorPage({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="min-h-screen bg-emerald-50 flex items-center justify-center px-6 py-16">

      <div
        role="alert"
        className="w-full max-w-lg bg-white rounded-3xl shadow-lg p-8 sm:p-12 text-center"
      >

        <div className="flex items-center justify-center mx-auto w-20 h-20 bg-red-100 rounded-full">

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="44"
            height="44"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-red-600"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8V12" />
            <path d="M12 16H12.01" />
          </svg>

        </div>

        <h1 className="mt-6 text-3xl font-bold text-emerald-950">
          Something went wrong
        </h1>

        <p
          lang="bn"
          className="mt-3 text-lg text-emerald-700"
        >
          দুঃখিত, একটি সমস্যা হয়েছে।
        </p>

        <p className="mt-5 text-gray-600 leading-7">
          An unexpected error occurred while loading this page.
          Please try again or return to the homepage.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">

          <button
            type="button"
            onClick={() => retry()}
            className="bg-emerald-800 text-white px-6 py-3 rounded-xl font-medium hover:bg-emerald-900 transition-colors"
          >
            Try Again
          </button>

          <Link
            href="/"
            className="border border-emerald-800 text-emerald-800 px-6 py-3 rounded-xl font-medium hover:bg-emerald-50 transition-colors"
          >
            Back to Home
          </Link>

        </div>

        <p className="mt-8 text-sm text-gray-500">
          🛺 Pothchola
        </p>

      </div>

    </main>
  );
}