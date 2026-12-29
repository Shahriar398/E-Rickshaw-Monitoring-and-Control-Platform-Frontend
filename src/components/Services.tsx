import ServiceCard from "./ServiceCard";

const services = [
  {
    icon: "🛺",
    title: "Vehicle Registration",
    description:
      "Register your e-rickshaw and manage vehicle information.",
  },
  {
    icon: "📋",
    title: "Licence Application",
    description:
      "Submit licence applications and track their approval status.",
  },
  {
    icon: "📱",
    title: "QR Verification",
    description:
      "Scan a vehicle QR code to verify its registration and licence.",
  },
  {
    icon: "🛡️",
    title: "Safety Reporting",
    description:
      "Report incidents and safety concerns involving e-rickshaws.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-16 px-6">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">

          <h2 className="text-3xl font-bold text-emerald-950">
            Our Services
          </h2>

          <p
            lang="bn"
            className="mt-3 text-gray-600"
          >
            আপনার প্রয়োজনীয় সকল সেবা এক জায়গায়
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}

        </div>

      </div>

    </section>
  );
}