"use client";
import { useDebounce } from "@/hooks/useDebounce";
import { useEffect, useRef, useState, type FormEventHandler } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

import { createUserSchema, updateUserSchema } from "@/lib/validation/user";

import { getFieldErrors, type FieldErrors } from "@/lib/validation/error";

import Link from "next/link";
import { api, type User } from "@/lib/api";

export default function UsersPanel() {
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [editing, setEditing] = useState<User | null>(null);
  const [confirmUser, setConfirmUser] = useState<User | null>(null);
  const [search, setSearch] = useState("");
  const [confirmAction, setConfirmAction] = useState<"status" | "delete">(
    "status",
  );

  const debouncedSearch = useDebounce(search);

  const filteredUsers = users.filter((user) =>
    [user.name, user.email, user.role].some((value) =>
      value.toLowerCase().includes(debouncedSearch.trim().toLowerCase()),
    ),
  );
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const dialogRef = useRef<HTMLDialogElement>(null);
  const editDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = editDialogRef.current;

    if (!dialog) return;

    if (editing && !dialog.open) {
      dialog.showModal();
    } else if (!editing && dialog.open) {
      dialog.close();
    }
  }, [editing]);

  useEffect(() => {
    Promise.all([api<User[]>("/users"), api<User>("/auth/me")])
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
    try {
      setUsers(await api<User[]>("/users"));
    } catch {
      setError(
        "Changes saved, but the user list could not refresh. Reload the page.",
      );
    }
  }
  async function deleteUser(user: User) {
    if (busy || !currentUser) return;

    setConfirmUser(null);
    setBusy(true);
    setError("");
    setSuccess("");

    try {
      await api(`/users/${user.id}`, {
        method: "DELETE",
      });

      setSuccess("Account deleted successfully");
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setBusy(false);
    }
  }

  const saveUser: FormEventHandler<HTMLFormElement> = async (event) => {
    event.preventDefault();

    if (busy || !currentUser) return;

    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));

    setError("");
    setSuccess("");
    setFieldErrors({});

    const schema = editing ? updateUserSchema : createUserSchema;

    const result = schema.safeParse(values);

    if (!result.success) {
      setFieldErrors(getFieldErrors(result.error.issues));
      return;
    }

    setBusy(true);

    try {
      await api(editing ? `/users/${editing.id}` : "/users", {
        method: editing ? "PATCH" : "POST",
        body: JSON.stringify(result.data),
      });

      setSuccess(
        editing
          ? "User updated successfully."
          : "Account created successfully.",
      );

      form.reset();
      setEditing(null);

      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setBusy(false);
    }
  };

  function editUser(user: User) {
    setEditing(user);
    setFieldErrors({});
    setError("");
    setSuccess("");
  }

  function closeEdit() {
    if (busy) return;
    setEditing(null);
    setFieldErrors({});
    setError("");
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
          : "Account activated successfully.",
      );

      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setBusy(false);
    }
  }

  const inputStyle =
    "w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-emerald-700";

  if (loading) {
    return <p className="p-6">Loading users...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Back navigation */}

      <Link href="/admin" className="text-emerald-800 hover:underline">
        ← Dashboard
      </Link>

      <h1 className="text-2xl font-bold text-emerald-900">User Management</h1>

      {/* Dashboard statistics */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 shadow">
          <p className="text-gray-500">Total Users</p>
          <p className="text-3xl font-bold text-emerald-800">{users.length}</p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow">
          <p className="text-gray-500">Active Users</p>
          <p className="text-3xl font-bold text-green-700">
            {users.filter((u) => u.isActive).length}
          </p>
        </div>

        <div className="bg-white rounded-xl p-5 shadow">
          <p className="text-gray-500">Inactive Users</p>
          <p className="text-3xl font-bold text-red-600">
            {users.filter((u) => !u.isActive).length}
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

          <button onClick={() => setSuccess("")} aria-label="Dismiss message">
            ✕
          </button>
        </div>
      )}

      {error && !editing && (
        <div
          role="alert"
          className="bg-red-50 border border-red-300 text-red-700 p-4 rounded-xl"
        >
          {error}
        </div>
      )}

      {/* Create staff account */}
      <section id="user-form" className="scroll-mt-5" hidden={!!editing}>
        <form
          noValidate
          onSubmit={saveUser}
          className="bg-white p-6 rounded-xl shadow space-y-4"
        >
          <h2 className="font-bold text-lg text-emerald-900">
            Create Staff Account
          </h2>

          <Input
            label="Full Name"
            name="name"
            error={fieldErrors.name}
            required
          />

          <Input
            label="Email"
            name="email"
            type="email"
            error={fieldErrors.email}
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            error={fieldErrors.password}
            required
          />

          <label className="block">
            Role
            <select name="role" className={inputStyle}>
              <option value="OPERATOR">Operator</option>
              <option value="VERIFIER">Verifier</option>
            </select>
            {fieldErrors.role && (
              <p className="text-sm text-red-600">{fieldErrors.role}</p>
            )}
          </label>

          <Button type="submit" disabled={busy || !currentUser}>
            {busy ? "Please wait..." : "Create Account"}
          </Button>
        </form>
      </section>

      <Input
        label="Search users"
        placeholder="Search by name, email or role"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {/* Users table */}

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-emerald-900 text-white">
            <tr>
              {["Name", "Email", "Role", "Status", "Actions"].map((label) => (
                <th key={label} className="p-4">
                  {label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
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
                      disabled={busy || !currentUser || user.role === "OWNER"}
                      onClick={() => editUser(user)}
                      className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg disabled:opacity-40"
                    >
                      Edit
                    </button>

                    <button
                      disabled={
                        busy ||
                        !currentUser ||
                        user.id === currentUser.id ||
                        (user.role === "ADMIN" && user.isActive)
                      }
                      title={
                        user.role === "ADMIN" && user.isActive
                          ? "Administrator accounts are protected"
                          : undefined
                      }
                      onClick={() => {
                        setConfirmAction("status");
                        setConfirmUser(user);
                      }}
                      className={`px-3 py-2 rounded-lg disabled:opacity-40 ${
                        user.isActive
                          ? "bg-red-50 text-red-700"
                          : "bg-green-50 text-green-700"
                      }`}
                    >
                      {user.isActive ? "Deactivate" : "Activate"}
                    </button>
                    {(user.role === "OPERATOR" || user.role === "VERIFIER") &&
                      !user.isActive && (
                        <button
                          disabled={busy || !currentUser}
                          onClick={() => {
                            setConfirmAction("delete");
                            setConfirmUser(user);
                          }}
                          className="rounded-lg bg-red-600 px-3 py-2
        text-white hover:bg-red-700 disabled:opacity-40"
                        >
                          Delete
                        </button>
                      )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredUsers.length === 0 && !error && (
          <p className="p-8 text-center text-gray-500">
            {debouncedSearch.trim()
              ? "No matching users found."
              : "No users found."}
          </p>
        )}
      </div>

      {/* Custom confirmation dialog */}

      {/* Custom confirmation dialog */}

      <dialog
        ref={dialogRef}
        aria-labelledby="confirm-title"
        onCancel={(event) => {
          event.preventDefault();
          setConfirmUser(null);
        }}
        className="fixed inset-0 m-auto w-[90%] max-w-md
    rounded-2xl bg-white p-6 shadow-xl
    backdrop:bg-black/40 backdrop:backdrop-blur-sm"
      >
        {confirmUser && (
          <>
            <h2 id="confirm-title" className="text-xl font-bold text-gray-900">
              {confirmAction === "delete"
                ? "Delete Account"
                : confirmUser.isActive
                  ? "Deactivate Account"
                  : "Activate Account"}
            </h2>

            <p className="mt-3 text-gray-600">
              Are you sure you want to{" "}
              {confirmAction === "delete"
                ? "delete"
                : confirmUser.isActive
                  ? "deactivate"
                  : "activate"}{" "}
              <strong>{confirmUser.name}</strong>?
            </p>

            {confirmAction === "delete" && (
              <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                This account will be removed from the user list. Its audit
                history will be preserved.
              </div>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setConfirmUser(null)}
                className="border rounded-lg px-4 py-2 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={() =>
                  confirmAction === "delete"
                    ? deleteUser(confirmUser)
                    : changeStatus(confirmUser)
                }
                disabled={busy}
                className={`text-white rounded-lg px-4 py-2 ${
                  confirmAction === "delete" || confirmUser.isActive
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-emerald-800 hover:bg-emerald-900"
                }`}
              >
                {confirmAction === "delete" ? "Delete Account" : "Confirm"}
              </button>
            </div>
          </>
        )}
      </dialog>
      {/* Edit user dialog */}

      <dialog
        ref={editDialogRef}
        aria-labelledby="edit-title"
        onCancel={(event) => {
          event.preventDefault();
          closeEdit();
        }}
        className="fixed inset-0 m-auto w-[92%] max-w-lg
    rounded-2xl bg-white p-0 shadow-xl
    backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      >
        {editing && (
          <form key={editing.id} noValidate onSubmit={saveUser}>
            <div className="flex items-center gap-4 border-b p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-xl font-bold text-emerald-800">
                {editing.name.charAt(0).toUpperCase()}
              </div>

              <div className="flex-1">
                <h2 id="edit-title" className="text-xl font-bold text-gray-900">
                  Edit User
                </h2>

                <p className="text-sm text-gray-500">
                  Update account information
                </p>
              </div>

              <button
                type="button"
                onClick={closeEdit}
                disabled={busy}
                aria-label="Close edit dialog"
                className="rounded-lg px-3 py-2 hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            <div className="space-y-5 p-6">
              <Input
                label="Full Name"
                name="name"
                defaultValue={editing.name}
                error={fieldErrors.name}
                required
              />

              <Input
                label="Email Address"
                name="email"
                type="email"
                defaultValue={editing.email}
                error={fieldErrors.email}
                required
              />

              <div className="flex justify-between rounded-xl bg-gray-50 p-4">
                <span>Account Role</span>

                <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                  {editing.role}
                </span>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 p-3 text-red-700"
                >
                  {error}
                </p>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t p-5">
              <button
                type="button"
                onClick={closeEdit}
                disabled={busy}
                className="rounded-lg border px-5 py-3 hover:bg-gray-100"
              >
                Cancel
              </button>

              <Button type="submit" disabled={busy || !currentUser}>
                {busy ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        )}
      </dialog>
    </div>
  );
}
