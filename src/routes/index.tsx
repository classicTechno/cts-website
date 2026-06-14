import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/cts/Navbar";
import { Hero } from "@/components/cts/Hero";
import { About } from "@/components/cts/About";
import { Products } from "@/components/cts/Products";
import { Industries } from "@/components/cts/Industries";
import { Clients } from "@/components/cts/Clients";
import { Testimonials } from "@/components/cts/Testimonials";
import { Support } from "@/components/cts/Support";
import { Contact } from "@/components/cts/Contact";
import { Footer } from "@/components/cts/Footer";
import { FloatingActions } from "@/components/cts/FloatingActions";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Industries />
      <Clients />
      <Testimonials />
      <Support />
      <Contact />
      <Footer />
      <FloatingActions />
    </main>
  );
}