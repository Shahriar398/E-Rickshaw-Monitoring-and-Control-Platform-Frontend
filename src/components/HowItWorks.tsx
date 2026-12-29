const steps = [
  {
    number: "01",
    title: "Create Account",
    description:
      "Register as an owner using your personal information.",
  },
  {
    number: "02",
    title: "Register Vehicle",
    description:
      "Submit your e-rickshaw information and required documents.",
  },
  {
    number: "03",
    title: "Get Verified",
    description:
      "Wait for your application to be reviewed and approved.",
  },
  {
    number: "04",
    title: "Manage Vehicles",
    description:
      "Access your dashboard and manage your registered vehicles.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-emerald-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-emerald-700 font-semibold">
            SIMPLE PROCESS
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-emerald-950 mt-3">
            How It Works
          </h2>

          <p className="text-gray-600 mt-4">
            Get started with Pothchola in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-800 text-white flex items-center justify-center text-xl font-bold">
                {step.number}
              </div>

              <h3 className="text-xl font-semibold text-emerald-950 mt-5">
                {step.title}
              </h3>

              <p className="text-gray-600 mt-3 leading-7">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}