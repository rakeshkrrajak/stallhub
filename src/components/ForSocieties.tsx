import { CheckCircle } from "lucide-react";

const benefits = [
  "Access to 50+ verified vendors in Bangalore",
  "Curated vendor shortlists for your event theme",
  "No more searching in WhatsApp groups",
  "Quality-checked food stalls and businesses",
  "Dedicated support for your event planning",
  "Completely free for apartment societies",
];

export default function ForSocieties() {
  return (
    <section id="societies" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              🏠 For Apartment Societies
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-tight">
              Planning a Community Event?
              <br />
              <span className="text-green-600">We Handle the Vendors.</span>
            </h2>
            <p className="mt-6 text-lg text-zinc-600 leading-relaxed">
              Whether it&apos;s a Diwali mela, food festival, flea market, or
              kids carnival — we bring verified vendors right to your apartment.
            </p>
            <ul className="mt-8 space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                  <span className="text-zinc-700">{b}</span>
                </li>
              ))}
            </ul>
            <a
              href="#society-form"
              className="inline-block mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-3.5 rounded-full text-base font-semibold transition-colors"
            >
              Register Your Event
            </a>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-amber-50 rounded-3xl p-8 sm:p-12">
            <div className="text-center">
              <div className="text-6xl mb-6">🎪</div>
              <h3 className="text-2xl font-bold text-zinc-900">
                Perfect for
              </h3>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  "Diwali Mela",
                  "Food Festival",
                  "Flea Market",
                  "Kids Carnival",
                  "Independence Day",
                  "New Year Event",
                ].map((event) => (
                  <div
                    key={event}
                    className="bg-white rounded-xl px-4 py-3 text-sm font-medium text-zinc-700 shadow-sm"
                  >
                    {event}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
