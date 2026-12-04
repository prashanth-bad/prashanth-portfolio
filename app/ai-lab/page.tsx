import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AILab from "@/components/AILab";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AI Lab",
  description:
    "Discover Prashanth's experimental AI Lab featuring computer vision plant disease detection, IoT network anomaly detection, and interactive RAG assistant.",
  alternates: {
    canonical: "/ai-lab",
  },
};

export default function AILabPage() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <div className="pt-12">
        <AILab />
      </div>
      <Footer />
    </main>
  );
}
