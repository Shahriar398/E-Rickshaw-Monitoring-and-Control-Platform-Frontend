"use client";

import { useId, useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { driverSchema, fields, type DriverForm, type FieldErrors } from "./driver-form";

export type Driver = DriverForm & { id: number };

type Props = {
  driver: Driver;
  onChanged: (action: "edited" | "deleted") => void;
};

export default function DriverActions({ driver, onChanged }: Props) {
  const formId = useId();
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  async function editDriver(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    setMessage("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const result = driverSchema.safeParse(values);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    setBusy(true);

    try {
      await api<string>(
        `/drivers/${driver.id}`,
        { method: "PUT", body: JSON.stringify(result.data) },
        "text",
      );
      setEditing(false);
      onChanged("edited");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not edit driver.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteDriver() {
    if (busy || !window.confirm(`Delete ${driver.name}? This cannot be undone.`)) {
      return;
    }

    setMessage("");
    setBusy(true);

    try {
      await api<{ message: string }>(`/drivers/${driver.id}`, { method: "DELETE" });
      onChanged("deleted");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not delete driver.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-3">
      {!editing && (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setMessage("");
              setErrors({});
              setEditing(true);
            }}
            className="rounded-md bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
          >
            Edit
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={deleteDriver}
            className="rounded-md bg-red-700 px-3 py-2 text-sm font-medium text-white hover:bg-red-800 disabled:opacity-50"
          >
            {busy ? "Deleting…" : "Delete"}
          </button>
        </div>
      )}

      {editing && (
        <form onSubmit={editDriver} noValidate>
          <fieldset disabled={busy} className="space-y-3 rounded-lg border border-gray-200 p-3">
            <legend className="px-1 font-semibold">Edit {driver.name}</legend>

            {fields.map((field) => {
              const id = `${formId}-${field.name}`;
              const error = errors[field.name]?.[0];

              return (
                <div key={field.name}>
                  <label htmlFor={id} className="block text-sm font-medium">
                    {field.label} <span lang="bn">/ {field.bn}</span>
                  </label>
                  <input
                    id={id}
                    name={field.name}
                    type={field.type}
                    defaultValue={driver[field.name]}
                    maxLength={"maxLength" in field ? field.maxLength : undefined}
                    required
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}-error` : undefined}
                    className="mt-1 w-full min-w-0 rounded-md border border-gray-400 px-3 py-2"
                  />
                  {error && (
                    <p id={`${id}-error`} className="text-sm text-red-700">
                      {error}
                    </p>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                className="rounded-md bg-emerald-700 px-3 py-2 text-white disabled:opacity-50"
              >
                {busy ? "Saving…" : "Save"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setMessage("");
                  setErrors({});
                }}
                className="rounded-md border border-gray-400 px-3 py-2"
              >
                Cancel
              </button>
            </div>
          </fieldset>
        </form>
      )}

      {message && <p role="alert" className="mt-2 text-sm text-red-700">{message}</p>}
    </div>
  );
}