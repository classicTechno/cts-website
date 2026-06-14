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
import { site } from "@/data/site";
import { contact } from "@/data/contact";

const title = `${site.name} — ${site.tagline}`;
const description = site.description;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/images/backgrounds/hero.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: "/images/backgrounds/hero.jpg" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.fullName,
          alternateName: site.name,
          description,
          url: "/",
          logo: "/images/backgrounds/hero.jpg",
          email: contact.email,
          telephone: contact.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: `${contact.address.line1}, ${contact.address.line2}`,
            addressLocality: contact.address.city,
            addressCountry: contact.address.country,
          },
        }),
      },
    ],
  }),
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
