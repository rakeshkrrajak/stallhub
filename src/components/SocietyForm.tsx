"use client";

import { useState, useCallback } from "react";
import AnimateIn from "./AnimateIn";
import Autocomplete from "./Autocomplete";
import BANGALORE_AREAS from "@/lib/bangalore-areas";
import { searchPlaces } from "@/lib/photon-search";
import { trackLead } from "@/lib/meta-pixel";

interface FormErrors {
  name?: string;
  phone?: string;
  apartmentName?: string;
  area?: string;
  eventType?: string;
}

function validatePhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-+]/g, "");
  const match = cleaned.match(/^(?:91)?([6-9]\d{9})$/);
  return !!match;
}

function normalizePhone(phone: string): string {
  const cleaned = phone.replace(/[\s\-+]/g, "");
  const match = cleaned.match(/^(?:91)?([6-9]\d{9})$/);
  return match ? `+91${match[1]}` : phone;
}

export default function SocietyForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [apartmentValue, setApartmentValue] = useState("");
  const [areaValue, setAreaValue] = useState("");

  const fetchPlaceSuggestions = useCallback(
    (query: string) => searchPlaces(query),
    []
  );

  function markTouched(field: string) {
    setTouched((t) => ({ ...t, [field]: true }));
  }

  function validate(data: FormData): FormErrors {
    const errs: FormErrors = {};
    const name = (data.get("name") as string || "").trim();
    const phone = (data.get("phone") as string || "").trim();
    const apartmentName = (data.get("apartmentName") as string || "").trim();
    const area = (data.get("area") as string || "").trim();
    const eventType = (data.get("eventType") as string || "").trim();

    if (!name || name.length < 2) errs.name = "Please enter your name";
    if (!phone) {
      errs.phone = "Phone number is required";
    } else if (!validatePhone(phone)) {
      errs.phone = "Enter a valid 10-digit Indian mobile number";
    }
    if (!apartmentName || apartmentName.length < 2) errs.apartmentName = "Please enter your apartment/villa/community name";
    if (!area || area.length < 2) errs.area = "Please enter your area in Bangalore";
    if (!eventType) errs.eventType = "Please select the type of event";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const errs = validate(data);
    setErrors(errs);
    setTouched({ name: true, phone: true, apartmentName: true, area: true, eventType: true });
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "society",
          name: (data.get("name") as string).trim(),
          phone: normalizePhone((data.get("phone") as string).trim()),
          apartmentName: (data.get("apartmentName") as string).trim(),
          area: (data.get("area") as string).trim(),
          eventType: data.get("eventType"),
          eventDate: data.get("eventDate"),
          stallCount: data.get("stallCount"),
          footfall: data.get("footfall"),
          budget: data.get("budget"),
          currentMethod: (data.get("currentMethod") as string || "").trim(),
          source: "website",
        }),
      });

      if (res.ok) {
        trackLead({
          content_name: "Community Registration",
          content_category: (data.get("eventType") as string) || "community",
        });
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
      <section id="society-form" className="py-24 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(34,197,94,0.08)_0%,_transparent_60%)]" />
        <div className="relative max-w-2xl mx-auto px-4 text-center">
          <AnimateIn>
            <div className="glass rounded-3xl p-10 sm:p-14 border border-green-500/20 glow-green">
              <div className="text-7xl mb-6">🎉</div>
              <h2 className="text-3xl font-bold text-white">
                Event Registered!
              </h2>
              <p className="mt-4 text-lg text-zinc-400">
                We&apos;ll contact you within 24 hours to understand your event
                needs and share our curated vendor catalog.
              </p>
              <div className="mt-8 glass-strong rounded-xl p-4 text-sm text-zinc-400">
                <strong className="text-green-400">What happens next?</strong>
                <br />
                Our team will call you → understand your event → send a vendor shortlist → help you finalize vendors.
              </div>
            </div>
          </AnimateIn>
        </div>
      </section>
    );
  }

  return (
    <section id="society-form" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(34,197,94,0.08)_0%,_transparent_60%)]" />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6">
        <AnimateIn>
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 glass-strong px-4 py-1.5 rounded-full text-sm font-medium mb-6 text-green-300">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              For Apartments & Villas
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Register Your <span className="text-gradient-green">Event</span>
            </h2>
            <p className="mt-4 text-zinc-400">
              Tell us about your upcoming event and we&apos;ll curate the best
              vendors for you.
              <span className="text-green-400 font-semibold"> 100% Free!</span>
            </p>
          </div>
        </AnimateIn>

        <AnimateIn delay={100}>
          <div className="glass-strong rounded-2xl p-4 mb-8 border border-green-500/10 flex items-start gap-3">
            <span className="text-xl mt-0.5">📋</span>
            <div>
              <p className="text-sm text-zinc-300 font-medium">What you need to register:</p>
              <p className="text-xs text-zinc-500 mt-1">
                Your name, apartment/villa name, area, and event type. Optional: date, stall count, budget. Takes 2 minutes!
              </p>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={200}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass rounded-3xl p-6 sm:p-10 border border-green-500/10 space-y-6"
          >
            <div className="flex items-center gap-2 text-green-400 text-sm font-medium mb-2">
              <span>👤</span> Your Details
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Your Name <span className="text-green-400">*</span>
                </label>
                <input
                  name="name"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.name && touched.name ? "border-red-500/60" : "border-white/10"} focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-white placeholder-zinc-600`}
                  placeholder="Your name"
                  onFocus={() => markTouched("name")}
                  onChange={() => errors.name && setErrors((e) => ({ ...e, name: undefined }))}
                />
                {errors.name && touched.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  WhatsApp Number <span className="text-green-400">*</span>
                </label>
                <input
                  name="phone"
                  type="tel"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.phone && touched.phone ? "border-red-500/60" : "border-white/10"} focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-white placeholder-zinc-600`}
                  placeholder="+91 98765 43210"
                  onFocus={() => markTouched("phone")}
                  onChange={() => errors.phone && setErrors((e) => ({ ...e, phone: undefined }))}
                />
                {errors.phone && touched.phone ? (
                  <p className="text-xs text-red-400 mt-1">{errors.phone}</p>
                ) : (
                  <p className="text-xs text-zinc-600 mt-1">We&apos;ll contact you on WhatsApp</p>
                )}
              </div>
            </div>

            <div className="h-px bg-white/5 my-2" />

            <div className="flex items-center gap-2 text-green-400 text-sm font-medium mb-2">
              <span>🏠</span> Apartment & Villa Details
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Apartment / Villa / Community Name <span className="text-green-400">*</span>
                </label>
                <Autocomplete
                  name="apartmentName"
                  placeholder="e.g., Prestige Lakeside, Palm Meadows"
                  value={apartmentValue}
                  onChange={(v) => {
                    setApartmentValue(v);
                    if (errors.apartmentName) setErrors((e) => ({ ...e, apartmentName: undefined }));
                  }}
                  onFocus={() => markTouched("apartmentName")}
                  suggestions={[]}
                  fetchSuggestions={fetchPlaceSuggestions}
                  error={!!(errors.apartmentName && touched.apartmentName)}
                  accentColor="green"
                />
                {errors.apartmentName && touched.apartmentName && <p className="text-xs text-red-400 mt-1">{errors.apartmentName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Area in Bangalore <span className="text-green-400">*</span>
                </label>
                <Autocomplete
                  name="area"
                  placeholder="e.g., Whitefield"
                  value={areaValue}
                  onChange={(v) => {
                    setAreaValue(v);
                    if (errors.area) setErrors((e) => ({ ...e, area: undefined }));
                  }}
                  onFocus={() => markTouched("area")}
                  suggestions={BANGALORE_AREAS}
                  fetchSuggestions={fetchPlaceSuggestions}
                  error={!!(errors.area && touched.area)}
                  accentColor="green"
                />
                {errors.area && touched.area && <p className="text-xs text-red-400 mt-1">{errors.area}</p>}
              </div>
            </div>

            <div className="h-px bg-white/5 my-2" />

            <div className="flex items-center gap-2 text-green-400 text-sm font-medium mb-2">
              <span>🎪</span> Event Details
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Type of Event <span className="text-green-400">*</span>
                </label>
                <select
                  name="eventType"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.eventType && touched.eventType ? "border-red-500/60" : "border-white/10"} focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-white`}
                  onFocus={() => markTouched("eventType")}
                  onChange={() => errors.eventType && setErrors((e) => ({ ...e, eventType: undefined }))}
                >
                  <option value="" className="bg-zinc-900">Select event type</option>
                  <option value="diwali_mela" className="bg-zinc-900">🪔 Diwali Mela</option>
                  <option value="food_festival" className="bg-zinc-900">🍕 Food Festival</option>
                  <option value="flea_market" className="bg-zinc-900">🛍️ Flea Market</option>
                  <option value="kids_carnival" className="bg-zinc-900">🎠 Kids Carnival</option>
                  <option value="birthday_party" className="bg-zinc-900">🎂 Birthday Party</option>
                  <option value="independence_day" className="bg-zinc-900">🇮🇳 Independence Day Event</option>
                  <option value="christmas_newyear" className="bg-zinc-900">🎉 Christmas / New Year</option>
                  <option value="holi" className="bg-zinc-900">🎨 Holi Celebration</option>
                  <option value="other" className="bg-zinc-900">📅 Other</option>
                </select>
                {errors.eventType && touched.eventType && <p className="text-xs text-red-400 mt-1">{errors.eventType}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Approximate Event Date <span className="text-zinc-600">(optional)</span>
                </label>
                <input
                  name="eventDate"
                  type="date"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-white"
                />
              </div>
            </div>

            <div className="h-px bg-white/5 my-2" />

            <div className="flex items-center gap-2 text-green-400 text-sm font-medium mb-2">
              <span>📊</span> Help Us Plan Better <span className="text-zinc-600 font-normal">(optional)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  How many stalls needed?
                </label>
                <select
                  name="stallCount"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-white"
                >
                  <option value="" className="bg-zinc-900">Select</option>
                  <option value="1-5" className="bg-zinc-900">1–5 (small event / birthday)</option>
                  <option value="5-10" className="bg-zinc-900">5–10</option>
                  <option value="10-20" className="bg-zinc-900">10–20</option>
                  <option value="20-50" className="bg-zinc-900">20–50</option>
                  <option value="50+" className="bg-zinc-900">50+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Expected Footfall
                </label>
                <select
                  name="footfall"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-white"
                >
                  <option value="" className="bg-zinc-900">Select</option>
                  <option value="below_50" className="bg-zinc-900">Less than 50 (birthday / small)</option>
                  <option value="50-200" className="bg-zinc-900">50–200</option>
                  <option value="200-500" className="bg-zinc-900">200–500</option>
                  <option value="500-1000" className="bg-zinc-900">500–1000</option>
                  <option value="above_1000" className="bg-zinc-900">1000+</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Budget per stall space
              </label>
              <select
                name="budget"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all text-white"
              >
                <option value="" className="bg-zinc-900">Select</option>
                <option value="free" className="bg-zinc-900">Free for vendors</option>
                <option value="below_2000" className="bg-zinc-900">Below ₹2,000</option>
                <option value="2000-5000" className="bg-zinc-900">₹2,000 – ₹5,000</option>
                <option value="above_5000" className="bg-zinc-900">₹5,000+</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                How do you currently find vendors?
              </label>
              <textarea
                name="currentMethod"
                rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all resize-none text-white placeholder-zinc-600"
                placeholder="e.g., WhatsApp groups, word of mouth, Instagram..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 disabled:from-green-800 disabled:to-emerald-800 disabled:cursor-not-allowed text-white py-4 rounded-xl text-base font-semibold transition-all duration-300 shadow-xl shadow-green-500/20 hover:shadow-green-500/40 hover:scale-[1.02]"
            >
              {submitting
                ? "Registering..."
                : "Register Your Event — It's Free"}
            </button>

            <p className="text-center text-xs text-zinc-600">
              No spam. No fees. We only contact you to help plan your event.
            </p>
          </form>
        </AnimateIn>
      </div>
    </section>
  );
}
