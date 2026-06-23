import Collections from "@/components/Collections";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <main className="overflow-hidden bg-ivory text-ink">
      <Navbar />
      <Hero />
      <Collections />
      <Products />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
