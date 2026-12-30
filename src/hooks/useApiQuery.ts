"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type QueryResult<T> = {
  key: string;
  data: T | null;
  error: string;
};

export function useApiQuery<T>(path: string) {
  const [result, setResult] =
    useState<QueryResult<T> | null>(null);

  const [version, setVersion] = useState(0);

  const key = `${version}:${path}`;

  useEffect(() => {
    const controller = new AbortController();

    api<T>(path, { signal: controller.signal })
      .then(data => {
        if (!controller.signal.aborted) {
          setResult({
            key,
            data,
            error: "",
          });
        }
      })
      .catch(err => {
        if (!controller.signal.aborted) {
          setResult({
            key,
            data: null,
            error: err instanceof Error
              ? err.message
              : "Failed to load data",
          });
        }
      });

    return () => controller.abort();

  }, [path, key]);

  const current = result?.key === key ? result : null;

  function refresh() {
    setVersion(previous => previous + 1);
  }

  return {
    data: current?.data ?? null,
    error: current?.error ?? "",
    loading: current === null,
    refresh,
  };
}