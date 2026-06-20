import React, { useState } from "react";
import { Menu, X, Phone, Shield, Sparkles, Droplets } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  onRequestQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setTab, onRequestQuote }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", tab: "home" },
    { label: "Services", tab: "services" },
    { label: "Gallery", tab: "gallery" },
    { label: "About Us", tab: "about" },
    { label: "Contact Us", tab: "contact" }
  ];

  const handleNavClick = (tab: string) => {
    setTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-brand-dark-950/95 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo - Bold Typography Design */}
        <button
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-3 text-left focus:outline-none cursor-pointer group"
        >
          <div className="w-10 h-10 bg-brand-blue-600 rounded-sm flex items-center justify-center font-black text-xl text-white transition-transform group-hover:scale-105">
            RD
          </div>
          <div>
            <span className="font-display font-black text-lg md:text-xl tracking-tighter uppercase text-white flex items-center leading-none">
              RD'S MOBILE&nbsp;<span className="text-brand-blue-500">CAR WASH</span>
            </span>
            <p className="text-[9px] text-gray-500 font-mono tracking-widest uppercase font-bold mt-1">Auto Detailing • Houston</p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-black uppercase tracking-widest">
          {navLinks.map((link) => (
            <button
              key={link.tab}
              onClick={() => handleNavClick(link.tab)}
              className={`pb-1 transition-all duration-200 cursor-pointer ${
                currentTab === link.tab
                  ? "text-white border-b-2 border-brand-blue-500"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {link.label}
            </button>
          ))}
          
          {/* Secret / Operator Portal Link */}
          <button
            onClick={() => handleNavClick("dashboard")}
            className={`pb-1 transition-all duration-200 flex items-center gap-1 cursor-pointer font-black ${
              currentTab === "dashboard"
                ? "text-emerald-400 border-b-2 border-emerald-500"
                : "text-gray-500 hover:text-emerald-400"
            }`}
            title="Operator Back-Office Portal"
          >
            <Shield className="w-3.5 h-3.5" />
            Portal
          </button>
        </nav>

        {/* Action Button CTA (Click to Call) */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:8177195056"
            className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-white/20 transition-all px-4 py-2 rounded-sm font-black uppercase text-xs tracking-wider text-white"
          >
            <Phone className="w-3.5 h-3.5 text-brand-blue-400 animate-bounce" />
            <span>(817) 719-5056</span>
          </a>

          <button
            onClick={onRequestQuote}
            className="bg-brand-blue-600 px-5 py-2.5 rounded-sm font-black uppercase text-xs tracking-wider text-white hover:bg-brand-blue-700 transition-all shadow-[4px_4px_0px_0px_rgba(14,165,233,0.3)] active:translate-y-0.5 cursor-pointer"
          >
            Request Free Quote
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center md:hidden gap-3">
          <a
            href="tel:8177195056"
            className="p-2.5 rounded-sm bg-white/5 border border-white/10 text-brand-blue-400 flex items-center justify-center"
            aria-label="Call Business"
          >
            <Phone className="w-4 h-4" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-sm bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-white/10 animate-in fade-in slide-in-from-top-4 duration-300 text-white">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.tab}
                onClick={() => handleNavClick(link.tab)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer flex items-center justify-between ${
                  currentTab === link.tab
                    ? "bg-brand-blue-500/20 text-brand-blue-300 border-l-4 border-brand-blue-500 pl-3"
                    : "text-gray-300 hover:bg-white/5"
                }`}
              >
                {link.label}
                <Sparkles className={`w-3.5 h-3.5 text-brand-blue-400/50 ${currentTab === link.tab ? "opacity-100" : "opacity-0"}`} />
              </button>
            ))}

            <button
              onClick={() => handleNavClick("dashboard")}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                currentTab === "dashboard"
                  ? "bg-emerald-500/20 text-emerald-300"
                  : "text-gray-400 hover:bg-white/5"
              }`}
            >
              <Shield className="w-4 h-4 text-emerald-400" />
              Operator Back-Office Portal
            </button>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuote();
                }}
                className="w-full py-3 rounded-xl bg-brand-blue-500 hover:bg-brand-blue-600 text-center font-display font-medium text-xs tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
              >
                Request Free Quote
              </button>
              
              <div className="text-center">
                <p className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Office / Team Contact</p>
                <a href="tel:8177195056" className="text-xs font-semibold text-white hover:text-brand-blue-400 mt-1 block">
                  (817) 719-5056 • tieciaayers@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
