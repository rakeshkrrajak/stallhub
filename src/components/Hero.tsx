"use client";

import AnimateIn from "./AnimateIn";

export default function Hero() {
  return (
    <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 overflow-hidden min-h-[90vh] flex items-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(249,115,22,0.15)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(168,85,247,0.1)_0%,_transparent_50%)]" />

      <div className="absolute top-20 right-10 w-72 h-72 bg-orange-500/10 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute top-40 left-1/4 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] animate-float-slow" />

      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="absolute top-32 right-20 text-4xl animate-float opacity-20 hidden lg:block">
        🎪
      </div>
      <div className="absolute bottom-40 left-16 text-3xl animate-float-slow opacity-15 hidden lg:block">
        🍔
      </div>
      <div className="absolute top-60 left-10 text-2xl animate-float opacity-10 hidden lg:block" style={{ animationDelay: "2s" }}>
        🎨
      </div>
      <div className="absolute bottom-32 right-32 text-3xl animate-float-slow opacity-15 hidden lg:block" style={{ animationDelay: "1s" }}>
        🎈
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-4xl mx-auto">
          <AnimateIn>
            <div className="inline-flex items-center gap-2 glass-strong px-5 py-2 rounded-full text-sm font-medium mb-8 text-orange-300">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
              Now Live in Bangalore
            </div>
          </AnimateIn>

          <AnimateIn delay={100}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              <span className="text-white">Community Events</span>
              <br />
              <span className="text-gradient-orange">Meet the Best Vendors</span>
            </h1>
          </AnimateIn>

          <AnimateIn delay={200}>
            <p className="mt-8 text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              StallHub connects apartments &amp; villas communities with verified
              food stalls, home bakers, boutiques &amp; vendors for festivals and events.
            </p>
          </AnimateIn>

          <AnimateIn delay={300}>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#vendor-form"
                className="w-full sm:w-auto group relative bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white px-10 py-4 rounded-full text-base font-semibold transition-all duration-300 shadow-xl shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-105"
              >
                <span className="relative z-10">🍔 I&apos;m a Vendor</span>
              </a>
              <a
                href="#society-form"
                className="w-full sm:w-auto glass-strong hover:bg-white/10 text-white px-10 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/10"
              >
                🏠 Apartments &amp; Villas
              </a>
            </div>
          </AnimateIn>

          <AnimateIn delay={400}>
            <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-zinc-500">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                  <span className="text-green-400 text-xs">✓</span>
                </span>
                Free to Register
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                  <span className="text-green-400 text-xs">✓</span>
                </span>
                Verified Vendors
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                  <span className="text-green-400 text-xs">✓</span>
                </span>
                Bangalore Only
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
