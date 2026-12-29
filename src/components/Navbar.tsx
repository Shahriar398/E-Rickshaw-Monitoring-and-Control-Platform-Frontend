import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white border-b border-emerald-100 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-5 py-4 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-emerald-800 rounded-xl p-2 text-2xl">
            🛺
          </div>

          <div>
            <p
              lang="bn"
              className="text-xl font-bold text-emerald-900"
            >
              পথচলা
            </p>

            <p className="text-xs text-gray-500 tracking-widest">
              POTHCHOLA
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-emerald-800 font-semibold"
          >
            Home
          </Link>

          <Link
            href="/register"
            className="text-gray-600 hover:text-emerald-800"
          >
            Owner Registration
          </Link>
        </div>

        {/* Authentication */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-emerald-800 font-medium hover:underline"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-emerald-800 text-white px-4 py-2.5 rounded-lg hover:bg-emerald-900 transition-colors text-sm font-medium"
          >
            Register
          </Link>
        </div>

      </nav>
    </header>
  );
}