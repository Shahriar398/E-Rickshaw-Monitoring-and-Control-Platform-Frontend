import Link from "next/link";
import Navbar from "@/components/Navbar";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#f2f7f4]">

    <Navbar />

      <section className="max-w-5xl mx-auto px-6 py-20 text-center">

        <p className="text-emerald-700 font-medium">
          E-Rickshaw Monitoring and Control Platform
        </p>

        <h2 className="mt-5 text-4xl md:text-5xl font-bold text-emerald-950">
          নিরাপদ যাত্রা, সুন্দর আগামী
        </h2>

        <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
          Register owners, manage vehicles, review applications
          and support safer e-rickshaw transportation.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">

          <Link
            href="/register"
            className="bg-emerald-800 text-white px-6 py-3 rounded-xl hover:bg-emerald-900"
          >
            Owner Registration
          </Link>

          <Link
            href="/login"
            className="border border-emerald-800 text-emerald-800 px-6 py-3 rounded-xl hover:bg-emerald-50"
          >
            Sign In
          </Link>

        </div>

      </section>

      <footer className="border-t border-emerald-100 text-center p-6 text-sm text-gray-600">
        Pothchola — E-Rickshaw Monitoring and Control Platform
      </footer>

    </main>
  );
}