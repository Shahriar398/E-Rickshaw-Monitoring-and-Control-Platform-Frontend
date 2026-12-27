"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";

import Link from "next/link";
import { api, type User } from "@/lib/api";

export default function UsersPanel() {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [editing, setEditing] = useState<User | null>(null);
  const [confirmUser, setConfirmUser] = useState<User | null>(null);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    Promise.all([
      api<User[]>("/users"),
      api<User>("/auth/me"),
    ])
      .then(([data, me]) => {
        setUsers(data);
        setCurrentUser(me);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (confirmUser && !dialog.open) {
      dialog.showModal();
    } else if (!confirmUser && dialog.open) {
      dialog.close();
    }
  }, [confirmUser]);

  async function refresh() {
    setUsers(await api<User[]>("/users"));
  }

async function saveUser(event: SubmitEvent<HTMLFormElement>) {    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);

    setBusy(true);
    setError("");
    setSuccess("");

    try {
      if (editing) {
        await api(`/users/${editing.id}`, {
          method: "PATCH",
          body: JSON.stringify({
            name: data.get("name"),
            email: data.get("email"),
          }),
        });

        setSuccess("User updated successfully.");
      } else {
        await api("/users", {
          method: "POST",
          body: JSON.stringify(Object.fromEntries(data)),
        });

        setSuccess("Account created successfully.");
      }

      form.reset();
      setEditing(null);

      await refresh();

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Request failed"
      );
    } finally {
      setBusy(false);
    }
  }

  function editUser(user: User) {
    setEditing(user);
    setError("");
    setSuccess("");

    document.getElementById("user-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  async function changeStatus(user: User) {
    const action = user.isActive ? "deactivate" : "activate";

    setConfirmUser(null);
    setBusy(true);
    setError("");
    setSuccess("");

    try {
      await api(`/users/${user.id}/${action}`, {
        method: "PATCH",
      });

      setSuccess(
        user.isActive
          ? "Account deactivated successfully."
          : "Account activated successfully."
      );

      await refresh();

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Request failed"
      );
    } finally {
      setBusy(false);
    }
  }

  const inputStyle =
    "w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-emerald-700";

  const buttonStyle =
    "bg-emerald-800 text-white rounded-lg px-4 py-3 hover:bg-emerald-900 disabled:opacity-50";

  if (loading) {
    return <p className="p-6">Loading users...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">

      {/* Back navigation */}

      <Link
        href="/admin"
        className="text-emerald-800 hover:underline"
      >
        ← Dashboard
      </Link>

      <h1 className="text-2xl font-bold text-emerald-900">
        User Management
      </h1>

      {/* Dashboard statistics */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-white rounded-xl p-5 shadow">
          <p className="text-gray-500">Total Users</p>
          <p className="text-3xl font-bold text-emerald-800">
            {users.length}
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow">
          <p className="text-gray-500">Active Users</p>
          <p className="text-3xl font-bold text-green-700">
            {users.filter(u => u.isActive).length}
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow">
          <p className="text-gray-500">Inactive Users</p>
          <p className="text-3xl font-bold text-red-600">
            {users.filter(u => !u.isActive).length}
          </p>
        </div>

      </div>

      {/* Success and error messages */}

      {success && (
        <div
          role="status"
          className="fixed bottom-5 right-5 left-5 sm:left-auto z-40 bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-xl shadow flex justify-between gap-5"
        >
          <span>{success}</span>

          <button
            onClick={() => setSuccess("")}
            aria-label="Dismiss message"
          >
            ✕
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="bg-red-50 border border-red-300 text-red-700 p-4 rounded-xl"
        >
          {error}
        </div>
      )}

      {/* Create and Edit form */}

      <section id="user-form" className="scroll-mt-5">

        <form
          key={editing?.id ?? "new"}
          onSubmit={saveUser}
          className="bg-white p-6 rounded-xl shadow space-y-4"
        >
          <h2 className="font-bold text-lg text-emerald-900">
            {editing ? "Edit User" : "Create Staff Account"}
          </h2>

          <label className="block">
            <span className="text-sm font-medium">Full Name</span>

            <input
              name="name"
              defaultValue={editing?.name}
              placeholder="Enter full name"
              required
              maxLength={100}
              className={inputStyle}
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium">Email</span>

            <input
              name="email"
              type="email"
              defaultValue={editing?.email}
              placeholder="Enter email"
              required
              maxLength={150}
              className={inputStyle}
            />
          </label>

          {!editing && (
            <>
              <label className="block">
                <span className="text-sm font-medium">Password</span>

                <input
                  name="password"
                  type="password"
                  placeholder="Minimum 8 characters"
                  required
                  minLength={8}
                  maxLength={72}
                  autoComplete="new-password"
                  className={inputStyle}
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium">Role</span>

                <select name="role" className={inputStyle}>
                  <option value="OPERATOR">Operator</option>
                  <option value="VERIFIER">Verifier</option>
                </select>
              </label>
            </>
          )}

          <div className="flex gap-3">

            <button
              type="submit"
              disabled={busy || !currentUser}
              className={buttonStyle}
            >
              {busy
                ? "Please wait..."
                : editing
                  ? "Save Changes"
                  : "Create Account"}
            </button>

            {editing && (
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="border border-gray-300 rounded-lg px-4 py-3"
              >
                Cancel
              </button>
            )}

          </div>
        </form>

      </section>

      {/* Users table */}

      <div className="bg-white rounded-xl shadow overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-emerald-900 text-white">
            <tr>
              {["Name", "Email", "Role", "Status", "Actions"].map(label => (
                <th key={label} className="p-4">
                  {label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>

            {users.map(user => (
              <tr key={user.id} className="border-b hover:bg-gray-50">

                <td className="p-4">{user.name}</td>

                <td className="p-4">{user.email}</td>

                <td className="p-4">{user.role}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      user.isActive
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {user.isActive ? "Active" : "Inactive"}
                  </span>
                </td>

                <td className="p-4">

                  <div className="flex flex-wrap gap-2">

                    <button
                      disabled={
                        busy ||
                        !currentUser ||
                        user.role === "OWNER"
                      }
                      onClick={() => editUser(user)}
                      className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg disabled:opacity-40"
                    >
                      Edit
                    </button>

                    <button
                      disabled={
                        busy ||
                        !currentUser ||
                        user.id === currentUser.id
                      }
                      onClick={() => setConfirmUser(user)}
                      className={`px-3 py-2 rounded-lg disabled:opacity-40 ${
                        user.isActive
                          ? "bg-red-50 text-red-700"
                          : "bg-green-50 text-green-700"
                      }`}
                    >
                      {user.isActive ? "Deactivate" : "Activate"}
                    </button>

                  </div>

                </td>

              </tr>
            ))}

          </tbody>
        </table>

        {users.length === 0 && !error && (
          <p className="p-5 text-gray-500">No users found.</p>
        )}

      </div>

      {/* Custom confirmation dialog */}

      <dialog
        ref={dialogRef}
        aria-labelledby="confirm-title"
        onCancel={(event) => {
          event.preventDefault();
          setConfirmUser(null);
        }}
        className="fixed inset-0 m-auto w-[90%] max-w-md rounded-2xl bg-white p-6 shadow-xl backdrop:bg-black/40"
      >

        {confirmUser && (
          <>
            <h2
              id="confirm-title"
              className="text-xl font-bold text-emerald-900"
            >
              {confirmUser.isActive
                ? "Deactivate Account"
                : "Activate Account"}
            </h2>

            <p className="mt-3 text-gray-600">
              Are you sure you want to
              {confirmUser.isActive ? " deactivate " : " activate "}
              <strong>{confirmUser.name}</strong>?
            </p>

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => setConfirmUser(null)}
                className="border rounded-lg px-4 py-2 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={() => changeStatus(confirmUser)}
                disabled={busy}
                className={`text-white rounded-lg px-4 py-2 ${
                  confirmUser.isActive
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-emerald-800 hover:bg-emerald-900"
                }`}
              >
                Confirm
              </button>

            </div>
          </>
        )}

      </dialog>

    </div>
  );
}