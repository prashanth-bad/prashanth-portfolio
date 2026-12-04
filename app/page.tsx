import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import AILab from "@/components/AILab";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Prashanth | Computer Science & IoT Engineer",
  description:
    "Portfolio of Prashanth, a Computer Science & IoT Engineer specializing in connected systems, cloud telemetry, machine learning, and software development.",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <Hero />

      <About />

      <Projects />

      <Research />

      <AILab />

      <Contact />

      <Footer />
    </main>
  );
}