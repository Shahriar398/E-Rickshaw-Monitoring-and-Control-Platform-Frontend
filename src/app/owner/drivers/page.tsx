import type { Metadata } from "next";
import Link from "next/link";
import DriversPanel from "./DriversPanel";

export const metadata: Metadata = { title: "My Drivers | Pothchola" };
export const instant = false;

export default function OwnerDriversPage() {
  return (
    <section className="mx-auto max-w-4xl rounded-xl bg-white p-4 shadow sm:p-6">
      <Link href="/owner" className="text-sm font-medium text-emerald-800 underline">
        My Profile <span lang="bn">/ আমার প্রোফাইল</span>
      </Link>
      <h1 className="mt-3 text-2xl font-bold text-emerald-900">
        My Drivers <span lang="bn">/ আমার চালকরা</span>
      </h1>
<Link
  href="/owner/drivers/new"
  className="mt-4 inline-block rounded-lg bg-emerald-900 px-4 py-2 font-medium text-white hover:bg-emerald-800"
>
  Add Driver <span lang="bn">/ চালক যোগ করুন</span>
</Link>


      <DriversPanel />
    </section>
  );
}
