"use client";

import AnimateIn from "./AnimateIn";

const categories = [
  { emoji: "🍔", name: "Food Stalls", desc: "Street food, regional cuisine, live counters", gradient: "from-orange-500/10 to-red-500/10", border: "hover:border-orange-500/30" },
  { emoji: "🍰", name: "Home Bakers", desc: "Cakes, cookies, brownies, desserts", gradient: "from-pink-500/10 to-rose-500/10", border: "hover:border-pink-500/30" },
  { emoji: "🚚", name: "Food Trucks", desc: "Mobile kitchens, fusion food", gradient: "from-amber-500/10 to-yellow-500/10", border: "hover:border-amber-500/30" },
  { emoji: "🛍️", name: "Fashion & Boutiques", desc: "Clothing, accessories, jewelry", gradient: "from-purple-500/10 to-violet-500/10", border: "hover:border-purple-500/30" },
  { emoji: "🎨", name: "Handicrafts", desc: "Handmade art, decor, gifts", gradient: "from-blue-500/10 to-cyan-500/10", border: "hover:border-blue-500/30" },
  { emoji: "🎈", name: "Kids Activities", desc: "Games, art workshops, rides", gradient: "from-green-500/10 to-teal-500/10", border: "hover:border-green-500/30" },
  { emoji: "🎂", name: "Birthday & Party", desc: "Face painters, balloon artists, magic shows, bouncy castles", gradient: "from-fuchsia-500/10 to-pink-500/10", border: "hover:border-fuchsia-500/30" },
  { emoji: "🎭", name: "Entertainment", desc: "DJs, emcees, live music, photo booths", gradient: "from-indigo-500/10 to-violet-500/10", border: "hover:border-indigo-500/30" },
];

export default function VendorCategories() {
  return (
    <section id="vendors" className="py-24 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(168,85,247,0.05)_0%,_transparent_70%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateIn>
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 glass-strong px-4 py-1.5 rounded-full text-sm font-medium mb-6 text-orange-300">
              Diverse Options
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white">
              Vendor <span className="text-gradient-orange">Categories</span>
            </h2>
            <p className="mt-4 text-lg text-zinc-500 max-w-xl mx-auto">
              We connect apartment & villa events with these types of vendors.
            </p>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat, i) => (
            <AnimateIn key={cat.name} delay={i * 80}>
              <div
                className={`card-3d relative glass rounded-2xl p-6 sm:p-8 border border-white/5 ${cat.border} group cursor-default transition-all duration-500 overflow-hidden`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative">
                  <div className="text-4xl sm:text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {cat.emoji}
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-orange-300 transition-colors duration-300">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-zinc-500 mt-2 leading-relaxed">{cat.desc}</p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={600}>
          <p className="text-center text-zinc-600 text-sm mt-10">
            Don&apos;t see your category? No worries — register below and tell us what you do!
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
