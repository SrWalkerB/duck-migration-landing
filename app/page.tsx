import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Screenshots from "./components/Screenshots";
import Downloads from "./components/Downloads";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main style={{ background: "#09090b", minHeight: "100vh" }}>
      <Hero />
      <Features />
      <HowItWorks />
      <Screenshots />
      <Downloads />
      <Footer />
    </main>
  );
}
