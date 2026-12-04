import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Research from "@/components/Research";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Explore Prashanth's research work on Smart Infant Incubator monitoring, IoT microclimate prediction using machine learning, and behavioral anomaly detection.",
  alternates: {
    canonical: "/research",
  },
};

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <div className="pt-12">
        <Research />
      </div>
      <Footer />
    </main>
  );
}
