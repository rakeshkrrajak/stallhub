export default function Hero() {
  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-white" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <span>📍</span> Now in Bangalore
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 leading-tight tracking-tight">
            Apartment Events
            <br />
            <span className="text-orange-500">Meet the Best Vendors</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            StallHub connects apartment societies with verified food stalls, home
            bakers, boutiques & vendors for community festivals and events.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#vendor-form"
              className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-full text-base font-semibold transition-all shadow-lg shadow-orange-200 hover:shadow-orange-300"
            >
              🍔 I&apos;m a Vendor
            </a>
            <a
              href="#society-form"
              className="w-full sm:w-auto bg-zinc-900 hover:bg-zinc-800 text-white px-8 py-3.5 rounded-full text-base font-semibold transition-all"
            >
              🏠 I&apos;m an Apartment Society
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-zinc-500">
            <div className="flex items-center gap-2">
              <span className="text-green-500 text-lg">✓</span> Free to
              Register
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500 text-lg">✓</span> Verified
              Vendors
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500 text-lg">✓</span> Bangalore Only
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
