import { MapPin } from "lucide-react";

const Footer = ({ settings }) => {
  return (
    <footer id="location" className="footer-section py-16 md:py-20" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {/* Brand */}
          <div>
            <h3 className="font-playfair text-2xl font-bold text-[#FDFBF7] mb-1">
              {settings?.logo_text || "TORINO"}
            </h3>
            <p className="font-outfit text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4">
              {settings?.logo_subtitle || "Social"}
            </p>
            <p className="font-outfit text-[#FDFBF7]/60 text-sm leading-relaxed">
              More than just a caf&eacute; &mdash; a space for mindful indulgence, balanced taste,
              wellness, and a curated experience for every mood.
            </p>
          </div>

          {/* Location */}
          <div>
            <h4 className="font-playfair text-lg font-semibold text-[#FDFBF7] mb-4">
              Visit Us
            </h4>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] mt-1 flex-shrink-0" />
              <p className="font-outfit text-[#FDFBF7]/70 text-sm leading-relaxed">
                {settings?.footer_address || "Khanpur, Vadodara, Gujarat 391101, India"}
              </p>
            </div>
          </div>

          {/* About */}
          <div id="about">
            <h4 className="font-playfair text-lg font-semibold text-[#FDFBF7] mb-4">
              About
            </h4>
            <p className="font-outfit text-[#FDFBF7]/60 text-sm leading-relaxed mb-4">
              Torino Social brings together global flavours with a focus on fresh, wholesome
              ingredients and artisanal craftsmanship. Every dish is a story of passion and quality.
            </p>
            <p className="font-outfit text-[#FDFBF7]/40 text-xs tracking-wider uppercase">
              A Product of India
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="gold-line mt-10 mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-outfit text-[#FDFBF7]/40 text-xs">
            &copy; {new Date().getFullYear()} Torino Social. All rights reserved.
          </p>
          <p className="font-outfit text-[#D4AF37]/70 text-sm tracking-[0.1em]">
            {settings?.tagline || "Eat Fresh \u2022 Sip Better \u2022 Stay Social"}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
