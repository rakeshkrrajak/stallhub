import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(249,115,22,0.03)_0%,_transparent_50%)]" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Logo size={30} />
              <span className="text-xl font-bold text-white">
                Stall<span className="text-gradient-orange">Hub</span>
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Connecting apartments & villas communities with the best
              vendors for festivals and events in Bangalore.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li>
                <a href="#how-it-works" className="hover:text-orange-400 transition-colors duration-300">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#vendor-form" className="hover:text-orange-400 transition-colors duration-300">
                  Register as Vendor
                </a>
              </li>
              <li>
                <a href="#society-form" className="hover:text-orange-400 transition-colors duration-300">
                  Register Your Event
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li className="flex items-center gap-2">
                <span className="text-base">📍</span> Bangalore, India
              </li>
              <li className="flex items-center gap-2">
                <span className="text-base">📧</span> hello@stallhub.in
              </li>
              <li className="flex items-center gap-2">
                <span className="text-base">📱</span> WhatsApp: Coming Soon
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-zinc-600">
          &copy; {new Date().getFullYear()} StallHub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
