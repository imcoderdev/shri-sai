import About from "@/components/About";
import Awards from "@/components/Awards";
import Booking from "@/components/Booking";
import Doctors from "@/components/Doctors";
import FloatingCTA from "@/components/FloatingCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Technology from "@/components/Technology";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[color:var(--bg)]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Services />
        <Doctors />
        <Technology />
        <Awards />
        <Booking />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
