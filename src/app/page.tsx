import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import HowItWorks from "@/components/HowItWorks";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">

      <Navbar />

      <main className="flex-1">
        <Hero />
        <Services />
        <Navbar />
      <Hero />
      <Services />
      <HowItWorks />
      <Footer />
      </main>

      <Footer />

    </div>
  );
}