const faqs = [
  {
    question: "What is Pothchola?",
    answer:
      "Pothchola is an e-rickshaw monitoring and control platform designed to simplify vehicle registration, verification and management.",
  },
  {
    question: "How can I register as an owner?",
    answer:
      "Click on Owner Registration and complete the registration form with your personal information.",
  },
  {
    question: "How do I register my e-rickshaw?",
    answer:
      "Sign in to your owner dashboard and submit your vehicle information along with the required documents for verification.",
  },
  {
    question: "Who verifies vehicle applications?",
    answer:
      "Authorized verifiers review submitted vehicle information and supporting documents.",
  },
  {
    question: "How can I check my application status?",
    answer:
      "You can check your application status from your owner dashboard after signing in.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-white py-20">
      <div className="max-w-3xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-emerald-700 font-semibold">
            FAQ
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-emerald-950 mt-3">
            Frequently Asked Questions
          </h2>

          <p className="text-gray-600 mt-4">
            Find answers to common questions about Pothchola.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border border-emerald-100 rounded-xl bg-emerald-50"
            >
              <summary className="flex justify-between items-center gap-4 cursor-pointer list-none p-5 font-semibold text-emerald-950">
                {faq.question}

                <span
                  aria-hidden="true"
                  className="text-2xl text-emerald-700 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>

              <p className="px-5 pb-5 text-gray-600 leading-7">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
}