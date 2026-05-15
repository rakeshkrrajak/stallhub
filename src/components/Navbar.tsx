"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-900/80 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Logo size={32} className="group-hover:scale-110 transition-transform duration-300" />
            <span className="text-xl font-bold text-white">
              Stall<span className="text-gradient-orange">Hub</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#how-it-works"
              className="text-sm font-medium text-zinc-400 hover:text-orange-400 transition-colors duration-300"
            >
              How It Works
            </a>
            <a
              href="#vendors"
              className="text-sm font-medium text-zinc-400 hover:text-orange-400 transition-colors duration-300"
            >
              For Vendors
            </a>
            <a
              href="#societies"
              className="text-sm font-medium text-zinc-400 hover:text-orange-400 transition-colors duration-300"
            >
              For Apartments & Villas
            </a>
            <a
              href="#vendor-form"
              className="relative bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-105"
            >
              Register Now
            </a>
          </div>

          <button
            className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass-strong border-t border-white/5">
          <div className="px-4 py-4 space-y-3">
            <a
              href="#how-it-works"
              className="block text-sm font-medium text-zinc-300 hover:text-orange-400 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              How It Works
            </a>
            <a
              href="#vendors"
              className="block text-sm font-medium text-zinc-300 hover:text-orange-400 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              For Vendors
            </a>
            <a
              href="#societies"
              className="block text-sm font-medium text-zinc-300 hover:text-orange-400 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              For Apartments & Villas
            </a>
            <a
              href="#vendor-form"
              className="block bg-gradient-to-r from-orange-500 to-amber-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold text-center"
              onClick={() => setMobileOpen(false)}
            >
              Register Now
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
