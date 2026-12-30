"use client";
import Link from "next/link";
import { useState } from "react";
import { useApiQuery } from "@/hooks/useApiQuery";

type AuditLog = {
  id: string;
  actorId: string;
  actorRole: string;
  action: string;
  targetType: string;
  targetId: string;
  createdAt: string;
};

type AuditResponse = {
  data: AuditLog[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

export default function AuditLogsPanel() {
  const [result, setResult] =
    useState<AuditResponse | null>(null);

  const [page, setPage] = useState(1);
  const {
  data: result,
  loading,
  error,
  refresh,
} = useApiQuery<AuditResponse>(
  `/audit-logs?page=${page}&limit=10`
);
function changePage(nextPage: number) {
  setPage(nextPage);
}
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    api<AuditResponse>(
      `/audit-logs?page=${page}&limit=10`,
      { signal: controller.signal }
    )
      .then((data) => {
        if (!controller.signal.aborted) {
          setResult(data);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load audit logs"
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [page, refreshKey]);

  function refresh() {
    setLoading(true);
    setError("");
    setRefreshKey((previous) => previous + 1);
  }

  function changePage(nextPage: number) {
    setLoading(true);
    setError("");
    setPage(nextPage);
  }

  function actionColor(action: string) {
    switch (action) {
      case "USER_CREATED":
      case "USER_ACTIVATED":
        return "bg-green-100 text-green-800";

      case "USER_UPDATED":
        return "bg-blue-100 text-blue-800";

      case "USER_DEACTIVATED":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  }

  function formatDate(date: string) {
    return new Date(date).toLocaleString("en-GB", {
      timeZone: "Asia/Dhaka",
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">

      {/* Back navigation */}

      <Link
        href="/admin"
        className="text-emerald-800 hover:underline"
      >
        ← Dashboard
      </Link>

      {/* Header */}

      <div className="flex flex-wrap justify-between items-center gap-4">

        <div>
          <h1 className="text-2xl font-bold text-emerald-900">
            Audit Logs
          </h1>

          <p className="text-gray-500 mt-1">
            Monitor account management activities.
          </p>
        </div>

        <button
          onClick={refresh}
          disabled={loading}
          className="bg-emerald-800 text-white px-5 py-2 rounded-lg hover:bg-emerald-900 disabled:opacity-50"
        >
          {loading ? "Loading..." : "Refresh"}
        </button>

      </div>

      {/* Total records */}

      {result && !error && (
        <div className="bg-white rounded-xl shadow p-5">

          <p className="text-gray-500">
            Total Audit Records
          </p>

          <p className="text-3xl font-bold text-emerald-800">
            {result.meta.total}
          </p>

        </div>
      )}

      {/* Error message */}

      {error && (
        <div
          role="alert"
          className="bg-red-50 border border-red-300 rounded-lg p-4 text-red-700"
        >
          {error}
        </div>
      )}

      {/* Loading message */}

      {loading && (
        <p role="status" className="text-gray-500">
          Loading audit logs...
        </p>
      )}

      {/* Audit table */}

      {!loading && !error && result && (

        <div className="bg-white rounded-xl shadow overflow-hidden">

          <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

              <thead className="bg-emerald-900 text-white">

                <tr>
                  <th className="p-4">Action</th>
                  <th className="p-4">Actor Role</th>
                  <th className="p-4">Actor ID</th>
                  <th className="p-4">Target Type</th>
                  <th className="p-4">Target ID</th>
                  <th className="p-4">Date & Time (BDT)</th>
                </tr>

              </thead>

              <tbody>

                {result.data.map((log) => (

                  <tr
                    key={log.id}
                    className="border-b border-gray-200 hover:bg-gray-50"
                  >

                    <td className="p-4">

                      <span
                        className={`inline-block rounded-full px-3 py-1 ${actionColor(
                          log.action
                        )}`}
                      >
                        {log.action.replaceAll("_", " ")}
                      </span>

                    </td>

                    <td className="p-4 font-medium">
                      {log.actorRole}
                    </td>

                    <td className="p-4 font-mono text-xs break-all min-w-40">
                      {log.actorId}
                    </td>

                    <td className="p-4">
                      {log.targetType}
                    </td>

                    <td className="p-4 font-mono text-xs break-all min-w-40">
                      {log.targetId}
                    </td>

                    <td className="p-4 whitespace-nowrap">
                      <time dateTime={log.createdAt}>
                        {formatDate(log.createdAt)}
                      </time>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* Empty state */}

          {result.data.length === 0 && (
            <p className="p-8 text-center text-gray-500">
              No audit records found.
            </p>
          )}

          {/* Pagination */}

          <div className="flex flex-wrap justify-between items-center gap-4 p-4">

            <p className="text-sm text-gray-500">
              Page {result.meta.page} of{" "}
              {Math.max(1, result.meta.totalPages)}
            </p>

            <div className="flex gap-2">

              <button
                disabled={page <= 1}
                onClick={() => changePage(page - 1)}
                className="border rounded-lg px-4 py-2 disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={page >= result.meta.totalPages}
                onClick={() => changePage(page + 1)}
                className="bg-emerald-800 text-white rounded-lg px-4 py-2 disabled:opacity-40"
              >
                Next
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}