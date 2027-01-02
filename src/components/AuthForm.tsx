"use client";

import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { api, roleHome, type User } from "@/lib/api";

import {
  loginSchema,
  registerSchema,
  type LoginValues,
  type RegisterValues,
} from "@/lib/validation/auth";

import {
  getFieldErrors,
  type FieldErrors,
} from "@/lib/validation/error";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import FormMessage from "@/components/ui/FormMessage";
import PasswordRequirements from "@/components/PasswordRequirements";

export default function AuthForm({
  register = false,
}: {
  register?: boolean;
}) {
  const router = useRouter();

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [confirmError, setConfirmError] = useState("");

  const [confirmPasswordValue, setConfirmPasswordValue] =
    useState("");

  const [fieldErrors, setFieldErrors] =
    useState<FieldErrors>({});

  // Live password matching
  const passwordsMatch =
    password.length > 0 &&
    confirmPasswordValue.length > 0 &&
    password === confirmPasswordValue;

  const passwordsMismatch =
    password.length > 0 &&
    confirmPasswordValue.length > 0 &&
    password !== confirmPasswordValue;

  // Form submission
  async function handleSubmit(
    event: SubmitEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (loading) return;

    setError("");
    setConfirmError("");
    setFieldErrors({});

    const formData = new FormData(event.currentTarget);

    const confirmPassword = formData.get("confirmPassword");

    formData.delete("confirmPassword");

    const values = Object.fromEntries(formData);

    const schema = register
      ? registerSchema
      : loginSchema;

    const result = schema.safeParse(values);

    let confirmationError = "";

    if (register) {
      if (!confirmPassword) {
        confirmationError = "Please confirm your password";
      } else if (values.password !== confirmPassword) {
        confirmationError = "Passwords do not match";
      }

      setConfirmError(confirmationError);
    }

    if (!result.success) {
      setFieldErrors(getFieldErrors(result.error.issues));
      return;
    }

    if (confirmationError) return;

    const payload: LoginValues | RegisterValues = result.data;

    setLoading(true);

    try {
      if (register) {
        await api("/auth/register", {
          method: "POST",
          body: JSON.stringify(payload),
        });

        router.replace("/login");
      } else {
        await api("/auth/login", {
          method: "POST",
          body: JSON.stringify(payload),
        });

        const user = await api<User>("/auth/me");

        router.replace(roleHome[user.role]);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  // Shared authentication form
  const form = (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="space-y-4 mt-6"
    >
      {/* Registration fields */}
      {register && (
        <>
          <Input
            label="Full Name / পূর্ণ নাম"
            name="name"
            onChange={(event) =>
              setFullName(event.target.value)
            }
            error={fieldErrors.name}
            required
          />

          <Input
            label="Phone / মোবাইল নম্বর"
            name="phone"
            type="tel"
            error={fieldErrors.phone}
            required
          />

          <Input
            label="Address / ঠিকানা"
            name="address"
            error={fieldErrors.address}
            required
          />

          <Input
            label="Identity Document Reference"
            name="identityDocumentReference"
            error={fieldErrors.identityDocumentReference}
            required
          />
        </>
      )}

      {/* Email */}
      <Input
        label="Email / ইমেইল"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Enter your email"
        error={fieldErrors.email}
        required
      />

      {/* Password */}
      <Input
        label="Password / পাসওয়ার্ড"
        name="password"
        type="password"
        placeholder="Enter your password"
        autoComplete={
          register ? "new-password" : "current-password"
        }
        onChange={
          register
            ? (event) => {
                setPassword(event.target.value);
                setConfirmError("");
              }
            : undefined
        }
        error={fieldErrors.password}
        required
      />

      {/* Password requirements */}
      {register && (
        <PasswordRequirements
          password={password}
          fullName={fullName}
        />
      )}

      {/* Confirm password */}
      {register && (
        <div>
          <Input
            label="Confirm Password / পাসওয়ার্ড নিশ্চিত করুন"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            onChange={(event) => {
              setConfirmPasswordValue(event.target.value);
              setConfirmError("");
            }}
            error={
              confirmError ||
              (passwordsMismatch
                ? "Passwords do not match"
                : undefined)
            }
            required
          />

          <div aria-live="polite">
            {passwordsMatch && !confirmError && (
              <p className="mt-2 flex items-center gap-2 text-sm font-medium text-emerald-700">
                <span aria-hidden="true">✓</span>
                Passwords match
              </p>
            )}
          </div>
        </div>
      )}

      {/* Error message */}
      <FormMessage message={error} />

      {/* Submit button */}
      <Button
        type="submit"
        className="w-full"
        disabled={loading}
      >
        {loading
          ? "Please wait..."
          : register
            ? "Register / নিবন্ধন"
            : "Login / লগইন"}
      </Button>
    </form>
  );

  // Registration page
  if (register) {
    return (
      <main className="min-h-screen bg-[#f2f7f4] flex items-center justify-center p-4">

        <div className="w-full max-w-lg bg-white rounded-2xl shadow p-6 sm:p-8">

          <h1 className="text-2xl font-bold text-emerald-800">
            পথচলা · Pothchola
          </h1>

          <h2 className="text-xl font-semibold mt-5 text-gray-800">
            Owner Registration
          </h2>

          {form}

          <div className="mt-5 text-center text-emerald-800">
            <Link href="/login">
              Already registered? Login
            </Link>
          </div>

        </div>
      </main>
    );
  }

  // Redesigned login page
  return (
    <main className="min-h-screen bg-[#f2f7f4] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl">

        {/* Left branding panel */}
        <section className="hidden lg:flex flex-col justify-between bg-emerald-950 p-12 text-white">

          <Link
            href="/"
            className="flex items-center gap-3 w-fit"
          >
            <div
              aria-hidden="true"
              className="bg-emerald-800 rounded-xl p-3 text-3xl"
            >
              🛺
            </div>

            <div>
              <p
                lang="bn"
                className="text-2xl font-bold"
              >
                পথচলা
              </p>

              <p className="text-xs tracking-widest text-emerald-200">
                POTHCHOLA
              </p>
            </div>
          </Link>

          <div className="my-10">

            <h2
              lang="bn"
              className="text-4xl font-bold leading-relaxed"
            >
              নিরাপদ যাত্রা,
              <br />
              <span className="text-emerald-300">
                সুন্দর আগামী
              </span>
            </h2>

            <p className="mt-4 text-emerald-100 leading-7">
              E-Rickshaw Monitoring and Control Platform
              for Bangladesh.
            </p>

          </div>

          <figure>
            <Image
              src="/images/rickshaw.jpg"
              alt="Electric rickshaws in Cumilla, Bangladesh"
              width={1000}
              height={655}
              sizes="(min-width: 1024px) 416px, 1px"
              className="w-full h-auto rounded-2xl object-cover"
            />

            <figcaption className="mt-2 text-xs text-emerald-200">
              Photo:{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Electric_trikes_overwhelm_Comilla_streets.jpg"
                className="underline"
              >
                M. Tawsif Salam
              </a>

              {" · "}

              <a
                href="https://creativecommons.org/licenses/by-sa/3.0/"
                className="underline"
              >
                CC BY-SA 3.0
              </a>
            </figcaption>
          </figure>

        </section>

        {/* Right login panel */}
        <section className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">

          {/* Back to home */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-emerald-800 hover:underline mb-10 w-fit"
          >
            <span aria-hidden="true">←</span>
            Back to Home
          </Link>

          {/* Mobile branding */}
          <div className="flex lg:hidden items-center gap-3 mb-8">

            <div
              aria-hidden="true"
              className="bg-emerald-800 rounded-xl p-3 text-3xl"
            >
              🛺
            </div>

            <div>
              <p
                lang="bn"
                className="text-2xl font-bold text-emerald-900"
              >
                পথচলা
              </p>

              <p className="text-xs tracking-widest text-gray-500">
                POTHCHOLA
              </p>
            </div>

          </div>

          {/* Login heading */}
          <h1 className="text-3xl sm:text-4xl font-bold text-emerald-950">
            Welcome Back
          </h1>

          <p className="mt-3 text-gray-600">
            Sign in to your Pothchola account.
          </p>

          <p
            lang="bn"
            className="mt-1 text-sm text-emerald-700"
          >
            আপনার অ্যাকাউন্টে লগইন করুন।
          </p>

          {/* Login form */}
          {form}

          {/* Registration link */}
          <div className="mt-8 border-t border-gray-200 pt-6 text-center">

            <p className="text-sm text-gray-600">
              Don&apos;t have an account?{" "}

              <Link
                href="/register"
                className="font-semibold text-emerald-800 hover:underline"
              >
                Register now
              </Link>
            </p>

          </div>

        </section>

      </div>
    </main>
  );
}