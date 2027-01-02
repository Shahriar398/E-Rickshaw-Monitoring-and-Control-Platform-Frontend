"use client";

import { useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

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

    // Keep confirmation out of the API payload
    formData.delete("confirmPassword");

    const values = Object.fromEntries(formData);

    const schema = register
      ? registerSchema
      : loginSchema;

    const result = schema.safeParse(values);

    // Confirm password validation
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

  return (
    <main
      className="min-h-screen bg-[#f2f7f4]
      flex items-center justify-center p-4"
    >
      <div
        className="w-full max-w-lg bg-white
        rounded-2xl shadow p-6 sm:p-8"
      >
        <h1 className="text-2xl font-bold text-emerald-800">
          পথচলা · Pothchola
        </h1>

        <h2 className="text-xl font-semibold mt-5 text-gray-800">
          {register ? "Owner Registration" : "Login"}
        </h2>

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
            error={fieldErrors.email}
            required
          />

          {/* Password */}
          <Input
            label="Password / পাসওয়ার্ড"
            name="password"
            type="password"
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

          {/* Live password requirements */}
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

              {/* Live matching feedback */}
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

        {/* Authentication links */}
        <div className="mt-5 text-center text-emerald-800">
          {register ? (
            <Link href="/login">
              Already registered? Login
            </Link>
          ) : (
            <Link href="/register">
              New owner? Register
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}