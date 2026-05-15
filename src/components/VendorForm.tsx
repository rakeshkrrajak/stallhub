"use client";

import { useState } from "react";
import AnimateIn from "./AnimateIn";

export default function VendorForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "vendor",
          name: data.get("name"),
          phone: data.get("phone"),
          businessName: data.get("businessName"),
          category: data.get("category"),
          instagram: data.get("instagram"),
          area: data.get("area"),
          eventsPerMonth: data.get("eventsPerMonth"),
          priceRange: data.get("priceRange"),
          challenge: data.get("challenge"),
          source: "website",
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section id="vendor-form" className="py-24 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(249,115,22,0.08)_0%,_transparent_60%)]" />
        <div className="relative max-w-2xl mx-auto px-4 text-center">
          <AnimateIn>
            <div className="glass rounded-3xl p-10 sm:p-14 border border-orange-500/20 glow-orange">
              <div className="text-7xl mb-6">🎉</div>
              <h2 className="text-3xl font-bold text-white">
                You&apos;re Registered!
              </h2>
              <p className="mt-4 text-lg text-zinc-400">
                We&apos;ll reach out to you on WhatsApp within 24 hours with
                upcoming apartment event opportunities in Bangalore.
              </p>
              <div className="mt-8 glass-strong rounded-xl p-4 text-sm text-zinc-400">
                <strong className="text-orange-400">What happens next?</strong>
                <br />
                Our team will call you → understand your business → match you with apartment events near you.
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>
    );
  }

  return (
    <section id="vendor-form" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(249,115,22,0.08)_0%,_transparent_60%)]" />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6">
        <AnimateIn>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 glass-strong px-4 py-1.5 rounded-full text-sm font-medium mb-6 text-orange-300">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
              For Vendors
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Join Our <span className="text-gradient-orange">Vendor Network</span>
            </h2>
            <p className="mt-4 text-zinc-400">
              Get access to apartment festivals and community events in Bangalore.
              <span className="text-orange-400 font-semibold"> 100% Free to register!</span>
            </p>
          </div>
        </AnimateIn>

        <AnimateIn delay={100}>
          <div className="glass-strong rounded-2xl p-4 mb-8 border border-orange-500/10 flex items-start gap-3">
            <span className="text-xl mt-0.5">📋</span>
            <div>
              <p className="text-sm text-zinc-300 font-medium">What you need to register:</p>
              <p className="text-xs text-zinc-500 mt-1">
                Your name, phone number, business name, and area in Bangalore. That&apos;s it — takes under 2 minutes!
              </p>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={200}>
          <form
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-6 sm:p-10 border border-orange-500/10 space-y-6"
          >
            <div className="flex items-center gap-2 text-orange-400 text-sm font-medium mb-2">
              <span>👤</span> Your Details
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Full Name <span className="text-orange-400">*</span>
                </label>
                <input
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-zinc-600"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  WhatsApp Number <span className="text-orange-400">*</span>
                </label>
                <input
                  name="phone"
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-zinc-600"
                  placeholder="+91 98765 43210"
                />
                <p className="text-xs text-zinc-600 mt-1">We&apos;ll contact you on WhatsApp</p>
              </div>
            </div>

            <div className="h-px bg-white/5 my-2" />

            <div className="flex items-center gap-2 text-orange-400 text-sm font-medium mb-2">
              <span>🏪</span> Business Details
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Business / Brand Name <span className="text-orange-400">*</span>
              </label>
              <input
                name="businessName"
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-zinc-600"
                placeholder="e.g., Mama's Kitchen"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  What do you sell? <span className="text-orange-400">*</span>
                </label>
                <select
                  name="category"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white"
                >
                  <option value="" className="bg-zinc-900">Select your category</option>
                  <option value="food_stall" className="bg-zinc-900">🍔 Food Stall</option>
                  <option value="home_baker" className="bg-zinc-900">🍰 Home Baker</option>
                  <option value="food_truck" className="bg-zinc-900">🚚 Food Truck</option>
                  <option value="fashion" className="bg-zinc-900">🛍️ Fashion / Boutique</option>
                  <option value="handicrafts" className="bg-zinc-900">🎨 Handicrafts / Art</option>
                  <option value="kids_activities" className="bg-zinc-900">🎈 Kids Activities</option>
                  <option value="other" className="bg-zinc-900">📦 Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Your Area in Bangalore <span className="text-orange-400">*</span>
                </label>
                <input
                  name="area"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-zinc-600"
                  placeholder="e.g., Koramangala"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Instagram Page URL <span className="text-zinc-600">(optional)</span>
              </label>
              <input
                name="instagram"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-zinc-600"
                placeholder="https://instagram.com/yourbrand"
              />
            </div>

            <div className="h-px bg-white/5 my-2" />

            <div className="flex items-center gap-2 text-orange-400 text-sm font-medium mb-2">
              <span>📊</span> Help Us Match You Better <span className="text-zinc-600 font-normal">(optional)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Events per month?
                </label>
                <select
                  name="eventsPerMonth"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white"
                >
                  <option value="" className="bg-zinc-900">Select</option>
                  <option value="0" className="bg-zinc-900">0 (looking to start)</option>
                  <option value="1-2" className="bg-zinc-900">1–2</option>
                  <option value="3-5" className="bg-zinc-900">3–5</option>
                  <option value="5+" className="bg-zinc-900">5+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Typical stall booking price?
                </label>
                <select
                  name="priceRange"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white"
                >
                  <option value="" className="bg-zinc-900">Select</option>
                  <option value="below_2000" className="bg-zinc-900">Below ₹2,000</option>
                  <option value="2000-5000" className="bg-zinc-900">₹2,000 – ₹5,000</option>
                  <option value="5000-10000" className="bg-zinc-900">₹5,000 – ₹10,000</option>
                  <option value="above_10000" className="bg-zinc-900">₹10,000+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Biggest challenge finding events?
              </label>
              <textarea
                name="challenge"
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none text-white placeholder-zinc-600"
                placeholder="Tell us what makes it hard to find good events..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 disabled:from-orange-800 disabled:to-amber-800 disabled:cursor-not-allowed text-white py-4 rounded-xl text-base font-semibold transition-all duration-300 shadow-xl shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-[1.02]"
            >
              {submitting ? "Registering..." : "Register as Vendor — It's Free"}
            </button>

            <p className="text-center text-xs text-zinc-600">
              No spam. No fees. We only contact you about relevant events.
            </p>
          </form>
        </AnimateIn>
      </div>
    </section>
  );
}
