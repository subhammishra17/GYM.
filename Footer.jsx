import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center md:text-left">

          {/* Brand / About */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Fitness<span className="text-blue-500">Zone</span>
            </h2>
            <p className="text-sm leading-relaxed max-w-sm mx-auto md:mx-0">
              Transform your body and mind with professional training programs,
              expert coaches, and a supportive fitness community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-red-500 transition">Home</a></li>
              <li><a href="/training" className="hover:text-red-500 transition">Training</a></li>
              <li><a href="/pricing" className="hover:text-red-500 transition">Pricing</a></li>
              <li><a href="/program" className="hover:text-red-500 transition">Program</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact Us
            </h3>
            <p className="text-sm mb-2">📍 Cuttack, Choudwar</p>
            <p className="text-sm mb-2">
              📞 <a href="tel:6372551581" className="hover:text-red-500">
                6372551581
              </a>
            </p>
            <p className="text-sm">🕒 Mon – Sat: 6AM – 10PM</p>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 py-4 text-center text-sm px-4">
        © {new Date().getFullYear()} FitnessZone. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
