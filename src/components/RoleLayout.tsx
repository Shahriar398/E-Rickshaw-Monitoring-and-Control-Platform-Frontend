"use client";

import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { useRouter } from "next/navigation";

import {
  api,
  ApiError,
  roleHome,
  type Role,
  type User,
} from "@/lib/api";

export default function RoleLayout({
  expectedRole,
  children,
}: {
  expectedRole: Role;
  children: ReactNode;
}) {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;

    api<User>("/auth/me")
      .then((data) => {
        if (cancelled) return;

        if (data.role !== expectedRole) {
          router.replace(roleHome[data.role]);
        } else {
          setUser(data);
        }
      })
      .catch((err) => {
        if (cancelled) return;

        if (err instanceof ApiError && err.status === 401) {
          router.replace("/login");
        } else {
          setError(
            err instanceof Error
              ? err.message
              : "Session check failed",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [expectedRole, router]);

  async function logout() {
    setBusy(true);
    setError("");

    try {
      await api("/auth/logout", {
        method: "POST",
      });

      router.replace("/login");
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        router.replace("/login");
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Logout failed",
        );
      }
    } finally {
      setBusy(false);
    }
  }

  if (!user) {
    return (
      <p className="p-6" role="status">
        {error || "Checking your session..."}
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-[#f2f7f4] text-gray-900">

      <header className="bg-emerald-900 text-white p-5 flex flex-wrap justify-between items-center gap-4">

        <div>
          <h1 className="text-xl font-bold">
            পথচলা · Pothchola
          </h1>

          <p>
            {user.name} | {user.role}
          </p>
        </div>

        <button
          onClick={logout}
          disabled={busy}
          className="bg-white text-emerald-900 px-4 py-2 rounded-lg disabled:opacity-50"
        >
          {busy ? "Please wait..." : "Logout"}
        </button>

      </header>

      <main className="p-6">

        {error && (
          <p role="alert" className="text-red-600 mb-4">
            {error}
          </p>
        )}

        {children}
      </main>

    </div>
  );
}