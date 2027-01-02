import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >
              <div
                aria-hidden="true"
                className="bg-emerald-800 rounded-xl p-2 text-2xl"
              >
                🛺
              </div>

              <div>
                <p lang="bn" className="text-2xl font-bold">
                  পথচলা
                </p>

                <p className="text-xs tracking-widest text-emerald-200">
                  POTHCHOLA
                </p>
              </div>
            </Link>

            <p className="mt-5 text-emerald-100 text-sm leading-7 max-w-sm">
              A digital platform for e-rickshaw registration,
              monitoring and management in Bangladesh.
            </p>

            <p lang="bn" className="mt-4 text-emerald-300">
              নিরাপদ যাত্রা, সুন্দর আগামী।
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h2 className="text-lg font-semibold mb-5">
              Quick Links
            </h2>

            <ul className="space-y-4 text-sm text-emerald-100">

              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  href="/#how-it-works"
                  className="hover:text-white hover:underline"
                >
                  How It Works
                </Link>
              </li>

              <li>
                <Link
                  href="/#faq"
                  className="hover:text-white hover:underline"
                >
                  Frequently Asked Questions
                </Link>
              </li>

            </ul>
          </nav>

          {/* Account links */}
          <nav aria-label="Account navigation">
            <h2 className="text-lg font-semibold mb-5">
              Account
            </h2>

            <ul className="space-y-4 text-sm text-emerald-100">

              <li>
                <Link
                  href="/register"
                  className="hover:text-white hover:underline"
                >
                  Owner Registration
                </Link>
              </li>

              <li>
                <Link
                  href="/login"
                  className="hover:text-white hover:underline"
                >
                  Sign In
                </Link>
              </li>

            </ul>
          </nav>

        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-emerald-800 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-center text-sm text-emerald-200">

          <p>
            © 2027 Pothchola. All rights reserved.
          </p>

          <p>
            E-Rickshaw Monitoring and Control Platform
          </p>

        </div>

      </div>

    </footer>
  );
}