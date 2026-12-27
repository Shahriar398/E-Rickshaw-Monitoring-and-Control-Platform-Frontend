"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Owner = {
  id: number;
  name: string;
  phone: string;
  address: string;
};

export default function OwnerDashboard() {
  const [owner, setOwner] = useState<Owner | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    api<Owner>("/auth/owner")
      .then((data) => {
        if (!cancelled) setOwner(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load profile",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!owner) {
    return <p>Loading...</p>;
  }

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h1 className="text-2xl font-bold text-emerald-900">
        My Profile
      </h1>

      <div className="mt-5 space-y-3">

        <p>Owner ID: {owner.id}</p>
        <p>Name: {owner.name}</p>
        <p>Phone: {owner.phone}</p>
        <p>Address: {owner.address}</p>

      </div>
    </div>
  );
}