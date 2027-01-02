import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import CallToAction from "@/components/CallToAction";
import BackToTop from "@/components/BackToTop";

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