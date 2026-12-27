import Link from "next/link";

export const instant = false;

export default function Dashboard() {
  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h1 className="text-2xl font-bold text-emerald-900">
        Admin Dashboard
      </h1>

      <Link
        href="/admin/users"
        className="inline-block mt-5 bg-emerald-800 text-white px-5 py-3 rounded-lg"
      >
        Manage Users
      </Link>

    </div>
  );
}