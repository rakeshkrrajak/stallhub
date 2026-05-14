const categories = [
  { emoji: "🍔", name: "Food Stalls", desc: "Street food, regional cuisine, live counters" },
  { emoji: "🍰", name: "Home Bakers", desc: "Cakes, cookies, brownies, desserts" },
  { emoji: "🚚", name: "Food Trucks", desc: "Mobile kitchens, fusion food" },
  { emoji: "🛍️", name: "Fashion & Boutiques", desc: "Clothing, accessories, jewelry" },
  { emoji: "🎨", name: "Handicrafts", desc: "Handmade art, decor, gifts" },
  { emoji: "🎈", name: "Kids Activities", desc: "Games, art workshops, rides" },
];

export default function VendorCategories() {
  return (
    <section id="vendors" className="py-20 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">
            Vendor Categories
          </h2>
          <p className="mt-4 text-lg text-zinc-500 max-w-xl mx-auto">
            We connect apartment events with these types of vendors.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="bg-white rounded-2xl p-6 border border-zinc-100 hover:border-orange-200 hover:shadow-lg transition-all group"
            >
              <div className="text-4xl mb-4">{cat.emoji}</div>
              <h3 className="text-lg font-bold text-zinc-900 group-hover:text-orange-600 transition-colors">
                {cat.name}
              </h3>
              <p className="text-sm text-zinc-500 mt-1">{cat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
