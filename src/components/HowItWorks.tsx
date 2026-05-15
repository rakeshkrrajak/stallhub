"use client";

import { ClipboardList, Users, PartyPopper } from "lucide-react";
import AnimateIn from "./AnimateIn";

const steps = [
  {
    icon: ClipboardList,
    title: "Register",
    description:
      "Vendors sign up with their business details. Apartments & villas register their upcoming events.",
    gradient: "from-orange-500/20 to-amber-500/20",
    iconColor: "text-orange-400",
    borderColor: "border-orange-500/20",
    glowColor: "hover:shadow-orange-500/10",
    number: "01",
  },
  {
    icon: Users,
    title: "We Match",
    description:
      "We curate the best vendors for each event based on category, area, and your preferences.",
    gradient: "from-green-500/20 to-cyan-500/20",
    iconColor: "text-green-400",
    borderColor: "border-green-500/20",
    glowColor: "hover:shadow-green-500/10",
    number: "02",
  },
  {
    icon: PartyPopper,
    title: "Event Happens",
    description:
      "Vendors set up at your apartment or villa event. Residents enjoy. Everyone wins.",
    gradient: "from-purple-500/20 to-blue-500/20",
    iconColor: "text-purple-400",
    borderColor: "border-purple-500/20",
    glowColor: "hover:shadow-purple-500/10",
    number: "03",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(249,115,22,0.05)_0%,_transparent_70%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 glass-strong px-4 py-1.5 rounded-full text-sm font-medium mb-6 text-purple-300">
              Simple Process
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">
              How It <span className="text-gradient-purple">Works</span>
            </h2>
            <p className="mt-4 text-lg text-zinc-500 max-w-xl mx-auto">
              Three simple steps to connect events with vendors.
            </p>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <AnimateIn key={i} delay={i * 150}>
              <div
                className={`card-3d relative glass rounded-2xl p-8 border ${step.borderColor} group cursor-default hover:shadow-2xl ${step.glowColor} transition-all duration-500`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center ${step.iconColor}`}>
                      <step.icon className="w-7 h-7" />
                    </div>
                    <span className="text-4xl font-bold text-white/5 group-hover:text-white/10 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
