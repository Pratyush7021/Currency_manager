import React from "react";

function Footer() {
return (
  <footer className="bg-[#0D1425] border-t border-zinc-800 py-6 mt-auto">

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

      <div className="flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Left */}
        <div className="text-center md:text-left">
          <h2 className="text-lg sm:text-xl font-bold text-[#2563EB]">
            Currency Manager
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base mt-1">
            Manage currencies with ease.
          </p>
        </div>

        {/* Center Links */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm sm:text-base text-zinc-300 text-center">

          <a href="/" className="hover:text-[#2563EB] transition">
            Dashboard
          </a>

          <a href="/currencies" className="hover:text-[#2563EB] transition">
            Currencies
          </a>

          <a href="/add-currency" className="hover:text-[#2563EB] transition">
            Add Currency
          </a>

        </div>

        {/* Right */}
        <div className="text-zinc-500 text-xs sm:text-sm text-center md:text-right">
          © {new Date().getFullYear()} Currency Manager
        </div>

      </div>

    </div>
  </footer>
);
}

export default Footer;