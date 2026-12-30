"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { api } from "@/lib/api";



function isAtLeast18(dateOfBirth: string): boolean {
  const [day, month, year] = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date()).split("/").map(Number);

  const [birthYear, birthMonth, birthDay] = dateOfBirth.split("-").map(Number);
  const birthdayPassed =
    month > birthMonth || (month === birthMonth && day >= birthDay);

  return year - birthYear - (birthdayPassed ? 0 : 1) >= 18;
}

const driverSchema = z.object({
  name: z.string().trim().min(1, "Enter a name.").max(50, "Use up to 50 characters."),
phone: z.string().trim().regex(
  /^01[3-9][0-9]{8}$/,
  "Enter a valid Bangladeshi mobile number. / সঠিক বাংলাদেশি মোবাইল নম্বর দিন।",
),
dateOfBirth: z.iso.date().refine(
  isAtLeast18,
  "Driver must be at least 18 years old. / চালকের বয়স অন্তত ১৮ বছর হতে হবে।",
),
  address: z.string().trim().min(1, "Enter an address.").max(105, "Use up to 105 characters."),
});

type DriverForm = z.infer<typeof driverSchema>;
type FieldErrors = Partial<Record<keyof DriverForm, string[]>>;

const fields = [
  { name: "name", label: "Name", bn: "নাম", type: "text", maxLength: 50 },
  { name: "phone", label: "Phone", bn: "ফোন", type: "tel", maxLength: 11 },
  { name: "dateOfBirth", label: "Date of birth", bn: "জন্মতারিখ", type: "date" },
  { name: "address", label: "Address", bn: "ঠিকানা", type: "text", maxLength: 105 },
] as const;

export default function NewDriverPage() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [created, setCreated] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || created) return;

    setMessage("");
    const formData = new FormData(event.currentTarget);
    const result = driverSchema.safeParse(Object.fromEntries(formData));

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      return;
    }

    setErrors({});
    setSaving(true);

    try {
      await api("/drivers", {
        method: "POST",
        body: JSON.stringify(result.data),
      });
      setCreated(true);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not add the driver.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="mx-auto max-w-xl rounded-xl bg-white p-4 shadow sm:p-6">
      <Link href="/owner/drivers" className="text-sm text-emerald-800 underline">
        My Drivers <span lang="bn">/ আমার চালকরা</span>
      </Link>

      <h1 className="mt-3 text-2xl font-bold text-emerald-900">
        Add Driver <span lang="bn">/ চালক যোগ করুন</span>
      </h1>

      {created ? (
        <div className="mt-5 space-y-3">
          <p role="status" className="text-emerald-800">
            Driver added successfully. <span lang="bn">চালক যোগ করা হয়েছে।</span>
          </p>


          <button
  type="button"
  onClick={() => {
    setErrors({});
    setMessage("");
    setCreated(false);
  }}
  className="block rounded-lg bg-emerald-900 px-4 py-2 font-medium text-white hover:bg-emerald-800"
>
  Add Another Driver <span lang="bn">/ আরও একজন চালক যোগ করুন</span>
</button>


          <Link href="/owner/drivers" className="font-semibold text-emerald-800 underline">
            View My Drivers <span lang="bn">/ চালকের তালিকা দেখুন</span>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-5">
          <fieldset disabled={saving} className="space-y-4">
            {fields.map((field) => {
              const error = errors[field.name]?.[0];

              return (
                <div key={field.name}>
                  <label htmlFor={field.name} className="block text-sm font-semibold">
                    {field.label} <span lang="bn">/ {field.bn}</span>
                  </label>
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    maxLength={"maxLength" in field ? field.maxLength : undefined}
                    required
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${field.name}-error` : undefined}
                    className="mt-1 w-full min-w-0 rounded-lg border border-gray-400 px-3 py-2"
                  />
                  {error && (
                    <p id={`${field.name}-error`} className="mt-1 text-sm text-red-700">
                      {error}
                    </p>
                  )}
                </div>
              );
            })}

            {message && <p role="alert" className="text-red-700">{message}</p>}

            <button
              type="submit"
              className="rounded-lg bg-emerald-900 px-4 py-2 font-medium text-white disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save Driver"}{" "}
              <span lang="bn">{saving ? "/ সংরক্ষণ হচ্ছে…" : "/ চালক সংরক্ষণ করুন"}</span>
            </button>
          </fieldset>
        </form>
      )}
    </section>
  );
}