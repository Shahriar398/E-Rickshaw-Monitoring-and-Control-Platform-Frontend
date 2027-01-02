export default function Loading() {
  return (
    <main className="min-h-screen bg-emerald-50 flex items-center justify-center px-6">

      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center text-center"
      >

        {/* Animated logo */}
        <div className="relative flex items-center justify-center w-28 h-28">

          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-4 border-emerald-200 border-t-emerald-800 motion-safe:animate-spin"
          />

          <span
            aria-hidden="true"
            className="text-5xl"
          >
            🛺
          </span>

        </div>

        {/* Brand name */}
        <p
          lang="bn"
          className="mt-7 text-4xl font-bold text-emerald-900"
        >
          পথচলা
        </p>

        <p className="mt-2 text-sm font-semibold tracking-widest text-emerald-700">
          POTHCHOLA
        </p>

        {/* Loading message */}
        <p className="mt-6 text-gray-600 motion-safe:animate-pulse">
          Loading, please wait...
        </p>

        <p
          lang="bn"
          className="mt-2 text-sm text-gray-600"
        >
          অনুগ্রহ করে অপেক্ষা করুন
        </p>

      </div>

    </main>
  );
}