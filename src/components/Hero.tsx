import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#f2f7f4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          <div className="text-center lg:text-left">

            <p className="text-emerald-700 text-sm sm:text-base font-semibold mb-4">
              E-Rickshaw Monitoring and Control Platform
            </p>

            <h1
              lang="bn"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-950 leading-relaxed"
            >
              নিরাপদ যাত্রা,
              <br />
              <span className="text-emerald-700">
                সুন্দর আগামী
              </span>
            </h1>

            <p className="mt-5 text-gray-600 text-base sm:text-lg leading-8 max-w-xl mx-auto lg:mx-0">
              Register your e-rickshaw, manage your vehicles
              and track licence applications from one place.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">

              <Link
                href="/register"
                className="w-full sm:w-auto text-center bg-emerald-800 text-white px-6 py-3 rounded-xl hover:bg-emerald-900 transition-colors font-medium"
              >
                Owner Registration
              </Link>

              <Link
                href="/login"
                className="w-full sm:w-auto text-center border border-emerald-800 text-emerald-800 px-6 py-3 rounded-xl hover:bg-emerald-100 transition-colors font-medium"
              >
                Sign In
              </Link>

            </div>
          </div>

          <figure className="w-full max-w-xl mx-auto">

            <Image
              src="/images/rickshaw.jpg"
              alt="Electric rickshaws in Cumilla, Bangladesh"
              width={1000}
              height={655}
              sizes="(max-width: 640px) 100vw, (max-width: 1023px) 576px, 520px"
              className="w-full h-auto rounded-2xl sm:rounded-3xl shadow-lg"
              loading="eager"
            />

            <figcaption className="mt-3 text-xs text-gray-500 text-center lg:text-right">
              Photo:{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Electric_trikes_overwhelm_Comilla_streets.jpg"
                className="underline hover:text-emerald-800"
              >
                M. Tawsif Salam
              </a>

              {" · "}

              <a
                href="https://creativecommons.org/licenses/by-sa/3.0/"
                className="underline hover:text-emerald-800"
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