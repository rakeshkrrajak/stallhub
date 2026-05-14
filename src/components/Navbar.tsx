"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🎪</span>
            <span className="text-xl font-bold text-zinc-900">
              Stall<span className="text-orange-500">Hub</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#how-it-works"
              className="text-sm font-medium text-zinc-600 hover:text-orange-500 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#vendors"
              className="text-sm font-medium text-zinc-600 hover:text-orange-500 transition-colors"
            >
              For Vendors
            </a>
            <a
              href="#societies"
              className="text-sm font-medium text-zinc-600 hover:text-orange-500 transition-colors"
            >
              For Societies
            </a>
            <a
              href="#vendor-form"
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-colors"
            >
              Register Now
            </a>
          </div>

          <button
            className="md:hidden p-2"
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
        <div className="md:hidden bg-white border-t border-zinc-200">
          <div className="px-4 py-4 space-y-3">
            <a
              href="#how-it-works"
              className="block text-sm font-medium text-zinc-600"
              onClick={() => setMobileOpen(false)}
            >
              How It Works
            </a>
            <a
              href="#vendors"
              className="block text-sm font-medium text-zinc-600"
              onClick={() => setMobileOpen(false)}
            >
              For Vendors
            </a>
            <a
              href="#societies"
              className="block text-sm font-medium text-zinc-600"
              onClick={() => setMobileOpen(false)}
            >
              For Societies
            </a>
            <a
              href="#vendor-form"
              className="block bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-semibold text-center"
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
