import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#f2f7f4]">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left side */}
          <div>
            <p className="text-emerald-700 font-semibold mb-4">
              E-Rickshaw Monitoring and Control Platform
            </p>

            <h2
              lang="bn"
              className="text-4xl md:text-5xl font-bold text-emerald-950 leading-relaxed"
            >
              নিরাপদ যাত্রা,
              <br />
              <span className="text-emerald-700">
                সুন্দর আগামী
              </span>
            </h2>

            <p className="mt-5 text-gray-600 text-lg leading-8">
              Register your e-rickshaw, manage your vehicles
              and track licence applications from one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                href="/register"
                className="bg-emerald-800 text-white px-6 py-3 rounded-xl hover:bg-emerald-900 transition-colors"
              >
                Owner Registration
              </Link>

              <Link
                href="/login"
                className="border border-emerald-800 text-emerald-800 px-6 py-3 rounded-xl hover:bg-emerald-100 transition-colors"
              >
                Sign In
              </Link>

            </div>
          </div>

          {/* Right side */}
          <figure>
            <Image
              src="/images/rickshaw.jpg"
              alt="Electric rickshaws in Cumilla, Bangladesh"
              width={1000}
              height={655}
              sizes="(max-width: 768px) 100vw, 550px"
              className="w-full h-auto rounded-3xl shadow-lg"
              loading="eager"
            />

            <figcaption className="mt-2 text-xs text-gray-500 text-right">
              Photo:{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Electric_trikes_overwhelm_Comilla_streets.jpg"
                className="underline"
              >
                M. Tawsif Salam
              </a>
              {" · "}
              <a
                href="https://creativecommons.org/licenses/by-sa/3.0/"
                className="underline"
              >
                CC BY-SA 3.0
              </a>
            </figcaption>
          </figure>

        </div>
      </div>
    </section>
  );
}