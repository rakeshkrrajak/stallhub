"use client";

import { useState } from "react";

export default function SocietyForm() {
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
          type: "society",
          name: data.get("name"),
          phone: data.get("phone"),
          apartmentName: data.get("apartmentName"),
          area: data.get("area"),
          eventType: data.get("eventType"),
          eventDate: data.get("eventDate"),
          stallCount: data.get("stallCount"),
          footfall: data.get("footfall"),
          budget: data.get("budget"),
          currentMethod: data.get("currentMethod"),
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
      <section id="society-form" className="py-20 bg-green-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-3xl font-bold text-zinc-900">
            Thanks for Registering!
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            We&apos;ll contact you within 24 hours to understand your event
            needs and share our curated vendor catalog.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="society-form" className="py-20 bg-green-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            🏠 For Apartment Societies
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Register Your Event
          </h2>
          <p className="mt-4 text-zinc-600">
            Tell us about your upcoming event and we&apos;ll curate the best
            vendors for you. Free!
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl shadow-green-100/50 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Your Name *
              </label>
              <input
                name="name"
                required
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-zinc-900"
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
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-zinc-900"
                placeholder="+91 98765 43210"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Apartment / Society Name *
              </label>
              <input
                name="apartmentName"
                required
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-zinc-900"
                placeholder="e.g., Prestige Lakeside"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Area in Bangalore *
              </label>
              <input
                name="area"
                required
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-zinc-900"
                placeholder="e.g., Whitefield"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Type of Event *
              </label>
              <select
                name="eventType"
                required
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-zinc-900 bg-white"
              >
                <option value="">Select event type</option>
                <option value="diwali_mela">Diwali Mela</option>
                <option value="food_festival">Food Festival</option>
                <option value="flea_market">Flea Market</option>
                <option value="kids_carnival">Kids Carnival</option>
                <option value="independence_day">Independence Day Event</option>
                <option value="christmas_newyear">Christmas / New Year</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Approximate Event Date
              </label>
              <input
                name="eventDate"
                type="date"
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-zinc-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                How many stalls needed?
              </label>
              <select
                name="stallCount"
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-zinc-900 bg-white"
              >
                <option value="">Select</option>
                <option value="5-10">5–10</option>
                <option value="10-20">10–20</option>
                <option value="20-50">20–50</option>
                <option value="50+">50+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                Expected Footfall
              </label>
              <select
                name="footfall"
                className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-zinc-900 bg-white"
              >
                <option value="">Select</option>
                <option value="below_200">Less than 200</option>
                <option value="200-500">200–500</option>
                <option value="500-1000">500–1000</option>
                <option value="above_1000">1000+</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">
              Budget per stall space
            </label>
            <select
              name="budget"
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-zinc-900 bg-white"
            >
              <option value="">Select</option>
              <option value="free">Free for vendors</option>
              <option value="below_2000">Below ₹2,000</option>
              <option value="2000-5000">₹2,000 – ₹5,000</option>
              <option value="above_5000">₹5,000+</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">
              How do you currently find vendors?
            </label>
            <textarea
              name="currentMethod"
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all resize-none text-zinc-900"
              placeholder="e.g., WhatsApp groups, word of mouth, Instagram..."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white py-4 rounded-xl text-base font-semibold transition-colors shadow-lg shadow-green-200"
          >
            {submitting
              ? "Registering..."
              : "Register Your Event — It's Free"}
          </button>
        </form>
      </div>
    </section>
  );
}
