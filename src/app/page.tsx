import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import CallToAction from "@/components/CallToAction";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: {
    absolute: "Pothchola | E-Rickshaw Monitoring and Control Platform",
  },

  description:
    "Register e-rickshaws, manage vehicles and track licence applications through Pothchola, a digital transportation platform for Bangladesh.",

  keywords: [
    "Pothchola",
    "পথচলা",
    "E-Rickshaw",
    "Vehicle Registration",
    "Rickshaw Monitoring",
    "Bangladesh Transportation",
    "Vehicle Management",
  ],

  openGraph: {
    title: "Pothchola | পথচলা",
    description:
      "A digital platform for e-rickshaw registration, monitoring and management in Bangladesh.",
    siteName: "Pothchola",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Pothchola | পথচলা",
    description:
      "E-Rickshaw Monitoring and Control Platform in Bangladesh.",
  },
};

export default function Home() {
  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <Services />
        <HowItWorks />
        <FAQ />
        <CallToAction />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}