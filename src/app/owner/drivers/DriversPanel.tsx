"use client";
import DriverActions, { type Driver } from "./DriverActions";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type DriverPage = {
  data: Driver[];
  meta: { page: number; total: number; totalPages: number };
};

type DriverResult =
  | { request: string; page: DriverPage }
  | { request: string; error: string };

export default function DriversPanel() {
  const [input, setInput] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState({ search: "", page: 1, attempt: 0 });
  const [result, setResult] = useState<DriverResult>();

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const search = input.trim();
      setQuery((current) =>
        current.search === search ? current : { ...current, search, page: 1 },
      );
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [input]);

  const params = new URLSearchParams({ page: String(query.page), limit: "10" });
  if (query.search) params.set("search", query.search);
  const path = `/drivers?${params}`;
  const request = `${path}:${query.attempt}`;
  const current = result?.request === request ? result : undefined;
  const searching = input.trim() !== query.search;

  useEffect(() => {
    const controller = new AbortController();
    api<DriverPage>(path, { signal: controller.signal })
      .then((page) => {
        if (!controller.signal.aborted) setResult({ request, page });
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({ request, error: "Could not load your drivers." });
        }
      });
    return () => controller.abort();
  }, [path, request]);

  const page = !searching && current && "page" in current ? current.page : undefined;
  const buttonStyle =
    "rounded-md border border-emerald-800 px-3 py-2 text-sm font-medium text-emerald-900 hover:bg-emerald-50 disabled:opacity-50";

  return (
    <div className="mt-5">
      <label htmlFor="driver-search" className="block text-sm font-semibold">
        Search by name or phone <span lang="bn">/ নাম বা ফোন দিয়ে খুঁজুন</span>
      </label>
      <input
        id="driver-search"
        type="search"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        className="mt-2 w-full max-w-md rounded-lg border border-gray-400 px-3 py-2 focus-visible:outline-2 focus-visible:outline-emerald-800"
      />

      {notice && (
        <p role="status" className="mt-3 text-sm font-medium text-emerald-800">
          {notice}
        </p>
      )}

      <div className="mt-4" aria-busy={searching || !current}>
        {searching || !current ? (
          <p role="status">Loading drivers… <span lang="bn">/ চালকের তালিকা লোড হচ্ছে…</span></p>
        ) : "error" in current ? (
          <div className="space-y-3">
            <p role="alert" className="text-red-700">
              {current.error} <span lang="bn">চালকের তালিকা লোড করা যায়নি।</span>
            </p>
            <button
              type="button"
              className={buttonStyle}
              onClick={() => setQuery((previous) => ({ ...previous, attempt: previous.attempt + 1 }))}
            >
              Retry <span lang="bn">/ আবার চেষ্টা করুন</span>
            </button>
          </div>
        ) : page?.data.length ? (
          <ul aria-label="My drivers" className="divide-y divide-gray-200 rounded-lg border border-gray-200">
            {page.data.map((driver) => (
              <li key={driver.id} className="px-4 py-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="min-w-0 wrap-break-word font-semibold text-emerald-950">
                    {driver.name}
                  </span>
                  <span className="text-sm text-gray-700">{driver.phone}</span>
                </div>
                <DriverActions
                  driver={driver}
                  onChanged={(action) => {
                    setNotice(action === "deleted" ? "Driver deleted." : "Driver updated.");
                    setQuery((previous) => ({
                      ...previous,
                      page:
                        action === "deleted" && page.data.length === 1
                          ? Math.max(1, previous.page - 1)
                          : previous.page,
                      attempt: previous.attempt + 1,
                    }));
                  }}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p role="status">
            {query.search ? "No matching drivers." : "No drivers yet."}{" "}
            <span lang="bn">{query.search ? "খোঁজের সাথে মেলে এমন চালক নেই।" : "এখনও কোনো চালক নেই।"}</span>
          </p>
        )}
      </div>

      {page && page.meta.totalPages > 1 && (
        <nav aria-label="Driver pages" className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className={buttonStyle}
            disabled={page.meta.page <= 1}
            onClick={() => setQuery((previous) => ({ ...previous, page: previous.page - 1 }))}
          >
            Previous <span lang="bn">/ আগের</span>
          </button>
          <span role="status" className="text-sm">
            Page {page.meta.page} of {page.meta.totalPages}
          </span>
          <button
            type="button"
            className={buttonStyle}
            disabled={page.meta.page >= page.meta.totalPages}
            onClick={() => setQuery((previous) => ({ ...previous, page: previous.page + 1 }))}
          >
            Next <span lang="bn">/ পরের</span>
          </button>
        </nav>
      )}
    </div>
  );
}
