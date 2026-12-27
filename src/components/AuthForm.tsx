"use client";

import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  api,
  roleHome,
  type User,
} from "@/lib/api";

export default function AuthForm({
  register = false,
}: {
  register?: boolean;
}) {
  const router = useRouter();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(
    event: SubmitEvent<HTMLFormElement>,  ) {
    event.preventDefault();

    setError("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData);

    try {
      if (register) {
        await api("/auth/register", {
          method: "POST",
          body: JSON.stringify(values),
        });

        router.replace("/login");
      } else {
        await api("/auth/login", {
          method: "POST",
          body: JSON.stringify(values),
        });

        const user = await api<User>("/auth/me");

        router.replace(roleHome[user.role]);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  }

  const inputStyle =
    "w-full border border-gray-300 rounded-lg p-3 mt-1 text-gray-900";

  return (
    <main className="min-h-screen bg-[#f2f7f4] flex items-center justify-center p-5">

      <div className="w-full max-w-lg bg-white rounded-2xl shadow p-8">

        <h1 className="text-2xl font-bold text-emerald-800">
          পথচলা · Pothchola
        </h1>

        <h2 className="text-xl font-semibold mt-5 text-gray-800">
          {register ? "Owner Registration" : "Login"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 mt-6 text-gray-800"
        >

          {register && (
            <>
              <label className="block">
                Full Name / পূর্ণ নাম

                <input
                  name="name"
                  className={inputStyle}
                  maxLength={100}
                  required
                />
              </label>

              <label className="block">
                Phone / মোবাইল নম্বর

                <input
                  name="phone"
                  type="tel"
                  pattern="01[3-9][0-9]{8}"
                  className={inputStyle}
                  required
                />
              </label>

              <label className="block">
                Address / ঠিকানা

                <input
                  name="address"
                  className={inputStyle}
                  maxLength={250}
                  required
                />
              </label>

              <label className="block">
                Identity Document Reference

                <input
                  name="identityDocumentReference"
                  className={inputStyle}
                  maxLength={100}
                  required
                />
              </label>
            </>
          )}

          <label className="block">
            Email / ইমেইল

            <input
              type="email"
              name="email"
              className={inputStyle}
              maxLength={150}
              autoComplete="email"
              required
            />
          </label>

          <label className="block">
            Password / পাসওয়ার্ড

            <input
              type="password"
              name="password"
              minLength={8}
              maxLength={72}
              autoComplete={
                register
                  ? "new-password"
                  : "current-password"
              }
              className={inputStyle}
              required
            />
          </label>

          {error && (
            <p role="alert" className="text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-800 text-white rounded-lg p-3 disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : register
                ? "Register / নিবন্ধন"
                : "Login / লগইন"}
          </button>

        </form>

        <div className="mt-5 text-center text-gray-700">

          {register ? (
            <Link
              href="/login"
              className="text-emerald-800"
            >
              Already registered? Login
            </Link>
          ) : (
            <Link
              href="/register"
              className="text-emerald-800"
            >
              New owner? Register
            </Link>
          )}

        </div>
      </div>

    </main>
  );
}