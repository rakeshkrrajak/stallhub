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
  businessName?: string;
  category?: string;
  area?: string;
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

export default function VendorForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [areaValue, setAreaValue] = useState("");

  const fetchAreaSuggestions = useCallback(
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
    const businessName = (data.get("businessName") as string || "").trim();
    const category = (data.get("category") as string || "").trim();
    const area = (data.get("area") as string || "").trim();

    if (!name || name.length < 2) errs.name = "Please enter your full name";
    if (!phone) {
      errs.phone = "Phone number is required";
    } else if (!validatePhone(phone)) {
      errs.phone = "Enter a valid 10-digit Indian mobile number";
    }
    if (!businessName || businessName.length < 2) errs.businessName = "Please enter your business name";
    if (!category) errs.category = "Please select your category";
    if (!area || area.length < 2) errs.area = "Please enter your area in Bangalore";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const errs = validate(data);
    setErrors(errs);
    setTouched({ name: true, phone: true, businessName: true, category: true, area: true });
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "vendor",
          name: (data.get("name") as string).trim(),
          phone: normalizePhone((data.get("phone") as string).trim()),
          businessName: (data.get("businessName") as string).trim(),
          category: data.get("category"),
          instagram: (data.get("instagram") as string || "").trim(),
          area: (data.get("area") as string).trim(),
          eventsPerMonth: data.get("eventsPerMonth"),
          priceRange: data.get("priceRange"),
          challenge: (data.get("challenge") as string || "").trim(),
          source: "website",
        }),
      });

      if (res.ok) {
        trackLead({
          content_name: "Vendor Registration",
          content_category: (data.get("category") as string) || "vendor",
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
                upcoming apartment & villa event opportunities in Bangalore.
              </p>
              <div className="mt-8 glass-strong rounded-xl p-4 text-sm text-zinc-400">
                <strong className="text-orange-400">What happens next?</strong>
                <br />
                Our team will call you → understand your business → match you with apartment & villa events near you.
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
              Get access to apartment & villa festivals and events across Bangalore.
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
            noValidate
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
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.name && touched.name ? "border-red-500/60" : "border-white/10"} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-zinc-600`}
                  placeholder="Your name"
                  onFocus={() => markTouched("name")}
                  onChange={() => errors.name && setErrors((e) => ({ ...e, name: undefined }))}
                />
                {errors.name && touched.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  WhatsApp Number <span className="text-orange-400">*</span>
                </label>
                <input
                  name="phone"
                  type="tel"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.phone && touched.phone ? "border-red-500/60" : "border-white/10"} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-zinc-600`}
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

            <div className="flex items-center gap-2 text-orange-400 text-sm font-medium mb-2">
              <span>🏪</span> Business Details
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Business / Brand Name <span className="text-orange-400">*</span>
              </label>
              <input
                name="businessName"
                className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.businessName && touched.businessName ? "border-red-500/60" : "border-white/10"} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white placeholder-zinc-600`}
                placeholder="e.g., Mama's Kitchen"
                onFocus={() => markTouched("businessName")}
                onChange={() => errors.businessName && setErrors((e) => ({ ...e, businessName: undefined }))}
              />
              {errors.businessName && touched.businessName && <p className="text-xs text-red-400 mt-1">{errors.businessName}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  What do you sell? <span className="text-orange-400">*</span>
                </label>
                <select
                  name="category"
                  className={`w-full px-4 py-3 rounded-xl bg-white/5 border ${errors.category && touched.category ? "border-red-500/60" : "border-white/10"} focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-white`}
                  onFocus={() => markTouched("category")}
                  onChange={() => errors.category && setErrors((e) => ({ ...e, category: undefined }))}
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
                {errors.category && touched.category && <p className="text-xs text-red-400 mt-1">{errors.category}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                  Your Area in Bangalore <span className="text-orange-400">*</span>
                </label>
                <Autocomplete
                  name="area"
                  placeholder="e.g., Koramangala"
                  value={areaValue}
                  onChange={(v) => {
                    setAreaValue(v);
                    if (errors.area) setErrors((e) => ({ ...e, area: undefined }));
                  }}
                  onFocus={() => markTouched("area")}
                  suggestions={BANGALORE_AREAS}
                  fetchSuggestions={fetchAreaSuggestions}
                  error={!!(errors.area && touched.area)}
                  accentColor="orange"
                />
                {errors.area && touched.area && <p className="text-xs text-red-400 mt-1">{errors.area}</p>}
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
