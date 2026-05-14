export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🎪</span>
              <span className="text-xl font-bold">
                Stall<span className="text-orange-400">Hub</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Connecting apartment communities with the best vendors for
              festivals and events in Bangalore.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a href="#how-it-works" className="hover:text-orange-400 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#vendor-form" className="hover:text-orange-400 transition-colors">
                  Register as Vendor
                </a>
              </li>
              <li>
                <a href="#society-form" className="hover:text-orange-400 transition-colors">
                  Register Your Event
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>📍 Bangalore, India</li>
              <li>📧 hello@stallhub.in</li>
              <li>📱 WhatsApp: Coming Soon</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-zinc-800 text-center text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} StallHub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
