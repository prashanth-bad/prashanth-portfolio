import Link from "next/link";
import { contactData } from "@/data/contactData";

export default function Footer() {
  const navLinks = [
    { name: "About", href: "/#about" },
    { name: "Projects", href: "/#projects" },
    { name: "Research", href: "/#research" },
    { name: "AI Lab", href: "/#ai-lab" },
    { name: "Contact", href: "/#contact" },
  ];

  return (
    <footer className="border-t border-white/10 bg-[#030303] py-16 text-zinc-400">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Info */}
          <div className="md:col-span-6">
            <Link href="/" className="inline-block text-xl font-bold tracking-[0.2em] text-white">
              PRASHANTH<span className="text-cyan-400">.</span>
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              Computer Science &amp; IoT Engineer specializing in connected hardware, real-time cloud telemetry, machine learning, and software architectures.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-xs text-emerald-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>Available for IoT &amp; Software Engineering Opportunities</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-cyan-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* External Links & Profiles */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Connect
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${contactData.email}`}
                  className="transition-colors hover:text-cyan-400"
                >
                  Email ({contactData.email})
                </a>
              </li>
              <li>
                <a
                  href={contactData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cyan-400"
                >
                  GitHub Profile
                </a>
              </li>
              <li>
                <a
                  href={contactData.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cyan-400"
                >
                  LinkedIn Profile
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Prashanth. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-zinc-600">Built with Next.js &amp; Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
