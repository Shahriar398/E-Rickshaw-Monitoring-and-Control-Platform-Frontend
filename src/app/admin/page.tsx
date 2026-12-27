import Link from "next/link";

export const instant = false;

export default function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">

      <h1 className="text-2xl font-bold text-emerald-900">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-bold text-emerald-900">
            User Management
          </h2>

          <p className="mt-2 text-gray-500">
            Create, edit and manage user accounts.
          </p>

          <Link
            href="/admin/users"
            className="inline-block mt-5 bg-emerald-800 text-white px-5 py-3 rounded-lg"
          >
            Manage Users
          </Link>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <h2 className="text-xl font-bold text-emerald-900">
            Audit Logs
          </h2>

          <p className="mt-2 text-gray-500">
            Review account activities and changes.
          </p>

          <Link
            href="/admin/audit-logs"
            className="inline-block mt-5 bg-emerald-800 text-white px-5 py-3 rounded-lg"
          >
            View Audit Logs
          </Link>

        </div>

      </div>

    </div>
  );
}