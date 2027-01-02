import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-emerald-50">

      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 py-20">

        <div className="text-center max-w-xl">

          <div
            aria-hidden="true"
            className="text-7xl mb-6"
          >
            🛺
          </div>

          <p className="text-8xl sm:text-9xl font-extrabold text-emerald-800">
            404
          </p>

          <h1 className="mt-5 text-3xl sm:text-4xl font-bold text-emerald-950">
            Page Not Found
          </h1>

          <p
            lang="bn"
            className="mt-4 text-xl font-medium text-emerald-700"
          >
            দুঃখিত, আপনি ভুল পথে চলে এসেছেন!
          </p>

          <p className="mt-5 text-gray-600 leading-7">
            The page you are looking for does not exist
            or may have been moved. Let&apos;s get you
            back on the right track.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">

            <Link
              href="/"
              className="bg-emerald-800 text-white px-7 py-3 rounded-xl font-medium hover:bg-emerald-900 transition-colors"
            >
              Back to Home
            </Link>

            <Link
              href="/login"
              className="border border-emerald-800 text-emerald-800 px-7 py-3 rounded-xl font-medium hover:bg-emerald-100 transition-colors"
            >
              Sign In
            </Link>

          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}