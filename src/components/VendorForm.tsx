"use client";

import { useState } from "react";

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
      <section id="vendor-form" className="py-20 bg-orange-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-3xl font-bold text-zinc-900">
            Thanks for Registering!
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            We&apos;ll reach out to you on WhatsApp within 24 hours with
            upcoming apartment event opportunities in Bangalore.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="vendor-form" className="py-20 bg-orange-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            🍔 For Vendors
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Join Our Vendor Network
          </h2>
          <p className="mt-4 text-zinc-600">
            Get access to apartment festivals and community events in Bangalore.
            Free to register!
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl shadow-orange-100/50 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Full Name *
              </label>
              <input
                name="name"
                required
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-zinc-900"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Phone Number *
              </label>
              <input
                name="phone"
                type="tel"
                required
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-zinc-900"
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">
              Business / Brand Name *
            </label>
            <input
              name="businessName"
              required
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-zinc-900"
              placeholder="e.g., Mama's Kitchen"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Business Category *
              </label>
              <select
                name="category"
                required
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-zinc-900 bg-white"
              >
                <option value="">Select category</option>
                <option value="food_stall">Food Stall</option>
                <option value="home_baker">Home Baker</option>
                <option value="food_truck">Food Truck</option>
                <option value="fashion">Fashion / Boutique</option>
                <option value="handicrafts">Handicrafts / Art</option>
                <option value="kids_activities">Kids Activities</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Your Area in Bangalore *
              </label>
              <input
                name="area"
                required
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-zinc-900"
                placeholder="e.g., Koramangala"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">
              Instagram Page URL
            </label>
            <input
              name="instagram"
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-zinc-900"
              placeholder="https://instagram.com/yourbrand"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Events per month?
              </label>
              <select
                name="eventsPerMonth"
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-zinc-900 bg-white"
              >
                <option value="">Select</option>
                <option value="0">0 (looking to start)</option>
                <option value="1-2">1–2</option>
                <option value="3-5">3–5</option>
                <option value="5+">5+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Typical stall booking price?
              </label>
              <select
                name="priceRange"
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-zinc-900 bg-white"
              >
                <option value="">Select</option>
                <option value="below_2000">Below ₹2,000</option>
                <option value="2000-5000">₹2,000 – ₹5,000</option>
                <option value="5000-10000">₹5,000 – ₹10,000</option>
                <option value="above_10000">₹10,000+</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">
              Biggest challenge finding events?
            </label>
            <textarea
              name="challenge"
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none text-zinc-900"
              placeholder="Tell us what makes it hard to find good events..."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white py-4 rounded-xl text-base font-semibold transition-colors shadow-lg shadow-orange-200"
          >
            {submitting ? "Registering..." : "Register as Vendor — It's Free"}
          </button>
        </form>
      </div>
    </section>
  );
}
