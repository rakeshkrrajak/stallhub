"use client";

import { CheckCircle } from "lucide-react";
import AnimateIn from "./AnimateIn";

const benefits = [
  "Access to 50+ verified vendors in Bangalore",
  "Curated vendor shortlists for your event theme",
  "No more searching in WhatsApp groups",
  "Quality-checked food stalls and businesses",
  "Dedicated support for your event planning",
  "Completely free for apartments & villas",
];

const eventTypes = [
  { name: "Diwali Mela", emoji: "🪔" },
  { name: "Food Festival", emoji: "🍕" },
  { name: "Flea Market", emoji: "🛍️" },
  { name: "Kids Carnival", emoji: "🎠" },
  { name: "Birthday Party", emoji: "🎂" },
  { name: "Independence Day", emoji: "🇮🇳" },
  { name: "New Year Event", emoji: "🎉" },
  { name: "Holi Celebration", emoji: "🎨" },
];

export default function ForSocieties() {
  return (
    <section id="societies" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,_rgba(34,197,94,0.05)_0%,_transparent_60%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimateIn>
            <div>
              <div className="inline-flex items-center gap-2 glass-strong px-4 py-1.5 rounded-full text-sm font-medium mb-6 text-green-300">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                For Apartments & Villas
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Planning a Community Event?
                <br />
                <span className="text-gradient-green">We Handle the Vendors.</span>
              </h2>
              <p className="mt-6 text-lg text-zinc-400 leading-relaxed">
                Whether it&apos;s a Diwali mela, food festival, birthday party,
                or kids carnival — we bring verified vendors right to your
                apartment or villa community.
              </p>
              <ul className="mt-8 space-y-4">
                {benefits.map((b, i) => (
                  <AnimateIn key={b} delay={i * 80}>
                    <li className="flex items-start gap-3 group">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                      <span className="text-zinc-300">{b}</span>
                    </li>
                  </AnimateIn>
                ))}
              </ul>
              <a
                href="#society-form"
                className="inline-block mt-10 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 shadow-xl shadow-green-500/20 hover:shadow-green-500/40 hover:scale-105"
              >
                Register Your Event — It&apos;s Free
              </a>
            </div>
          </AnimateIn>

          <AnimateIn delay={200}>
            <div className="relative glass rounded-3xl p-8 sm:p-10 border border-green-500/10 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-cyan-500/5" />
              <div className="relative text-center">
                <div className="text-6xl mb-6">🎪</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Perfect for
                </h3>
                <p className="text-zinc-500 text-sm mb-8">Events we help you organize</p>
                <div className="grid grid-cols-2 gap-3">
                  {eventTypes.map((event, i) => (
                    <AnimateIn key={event.name} delay={300 + i * 60}>
                      <div className="glass-strong rounded-xl px-4 py-3 text-sm font-medium text-zinc-300 hover:text-white hover:border-green-500/30 transition-all duration-300 cursor-default flex items-center gap-2 justify-center">
                        <span>{event.emoji}</span>
                        {event.name}
                      </div>
                    </AnimateIn>
                  ))}
                </div>
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
