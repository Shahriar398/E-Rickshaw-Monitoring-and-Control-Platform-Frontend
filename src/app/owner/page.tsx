import Link from "next/link";
import OwnerProfile from "./OwnerProfile";

export const instant = false;

export default function OwnerPage() {
  return (
    <div className="space-y-4">
      <nav aria-label="Owner tools">
        <Link
          href="/owner/drivers"
          className="inline-block rounded-lg bg-emerald-900 px-4 py-2 font-medium text-white hover:bg-emerald-800"
        >
          My Drivers <span lang="bn">/ আমার চালকরা</span>
        </Link>
      </nav>
      <OwnerProfile />
    </div>
  );
}
