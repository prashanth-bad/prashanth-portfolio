import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Prashanth's background in Computer Science Engineering (IoT), Mechatronics & Smart Factory diploma, technical journey, skills, and engineering mindset.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <div className="pt-12">
        <About />
      </div>
      <Footer />
    </main>
  );
}
