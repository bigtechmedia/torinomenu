import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";

const Navbar = ({ settings }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex flex-col items-start" data-testid="navbar-logo">
            <span
              className={`font-playfair text-xl md:text-2xl font-bold tracking-wider transition-colors duration-300 ${
                scrolled ? "text-[#1A3A3A]" : "text-[#FDFBF7]"
              }`}
            >
              {settings?.logo_text || "TORINO"}
            </span>
            <span
              className={`font-outfit text-[10px] md:text-xs tracking-[0.3em] uppercase -mt-1 transition-colors duration-300 ${
                scrolled ? "text-[#D4AF37]" : "text-[#D4AF37]"
              }`}
            >
              {settings?.logo_subtitle || "Social"}
            </span>
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {["Menu", "About", "Location"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                data-testid={`nav-link-${link.toLowerCase()}`}
                className={`font-outfit text-sm tracking-[0.1em] uppercase transition-colors duration-300 hover:text-[#D4AF37] ${
                  scrolled ? "text-[#1A3A3A]" : "text-[#FDFBF7]"
                }`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Location Badge */}
          <div
            className={`hidden sm:flex items-center gap-1.5 text-xs font-outfit transition-colors duration-300 ${
              scrolled ? "text-[#5C7070]" : "text-[#FDFBF7]/70"
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Vadodara, Gujarat</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
