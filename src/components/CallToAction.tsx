import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="bg-white px-6 py-16">
      <div className="max-w-6xl mx-auto bg-emerald-900 rounded-3xl px-6 py-16 text-center">

        <p className="text-emerald-200 font-semibold tracking-widest text-sm">
          GET STARTED
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
          Ready to join Pothchola?
        </h2>

        <p className="text-xl text-emerald-100 mt-3">
          নিরাপদ যাত্রার শুরু হোক আজই
        </p>

        <p className="text-emerald-100 mt-5 max-w-2xl mx-auto leading-7">
          Create your owner account and take the first step
          towards managing your e-rickshaw digitally.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">

          <Link
            href="/register"
            className="bg-white text-emerald-900 font-semibold px-7 py-3 rounded-xl hover:bg-emerald-100 transition-colors"
          >
            Create Owner Account
          </Link>

          <Link
            href="/login"
            className="border border-white text-white font-semibold px-7 py-3 rounded-xl hover:bg-emerald-800 transition-colors"
          >
            Access My Account
          </Link>

        </div>

      </div>
    </section>
  );
}
