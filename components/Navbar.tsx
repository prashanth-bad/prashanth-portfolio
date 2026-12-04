"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "About", href: "/#about", path: "/about" },
  { name: "Projects", href: "/#projects", path: "/projects" },
  { name: "Research", href: "/#research", path: "/research" },
  { name: "AI Lab", href: "/#ai-lab", path: "/ai-lab" },
  { name: "Contact", href: "/#contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#050505]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand Logo */}
        <Link
          href="/"
          className="text-lg font-bold tracking-[0.2em] text-white transition-opacity hover:opacity-90"
        >
          PRASHANTH<span className="text-cyan-400">.</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const isActive =
              pathname === item.path ||
              (item.path === "/projects" && pathname.startsWith("/projects/"));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-cyan-300"
                    : "text-zinc-400 hover:text-cyan-300"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/#contact"
            className="rounded-full border border-cyan-400/40 px-5 py-2 text-sm font-medium text-cyan-300 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
          >
            Let&apos;s Connect
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition-colors hover:bg-white/5 hover:text-white md:hidden"
          aria-label="Toggle Navigation Menu"
          aria-expanded={isOpen}
          aria-controls="mobile-nav-drawer"
        >
          {isOpen ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-b border-white/10 bg-[#080808]/95 px-6 py-6 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-cyan-400"
              >
                {item.name}
              </Link>
            ))}
            <div className="mt-2 border-t border-white/10 pt-4">
              <Link
                href="/#contact"
                onClick={() => setIsOpen(false)}
                className="block w-full rounded-full border border-cyan-400/40 bg-cyan-400/10 py-3 text-center text-sm font-semibold text-cyan-300 transition-all hover:bg-cyan-400 hover:text-black"
              >
                Let&apos;s Connect
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
