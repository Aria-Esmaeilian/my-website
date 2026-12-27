import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import Projects from "@/components/home/Projects";
import Services from "@/components/home/Services";
import About from "@/components/home/About";
import Footer from "@/components/layout/Footer";

export const instant = false;

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Projects />
      <Services />
      <About />
      <Footer />
    </main>
  );
}
