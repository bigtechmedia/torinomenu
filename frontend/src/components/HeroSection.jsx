const HeroSection = () => {
  return (
    <section data-testid="hero-section" className="hero-section flex items-center justify-center relative">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://static.prod-images.emergentagent.com/jobs/7e96cb91-212e-4124-9f67-e4d100b53c32/images/aa2b1b74ac446ed0a8b5d89807a8580a41c0c6a3a0fca27931daebbebf5dde15.png"
          alt="Torino Social Interior"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 text-left w-full">
        <div className="max-w-2xl">
          {/* Decorative Script */}
          <p className="font-script text-[#D4AF37] text-2xl md:text-3xl mb-4 opacity-90">
            Welcome to
          </p>

          {/* Main Title */}
          <h1
            data-testid="hero-title"
            className="font-playfair text-[#FDFBF7] text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-3"
          >
            TORINO
            <span className="block text-[#D4AF37]">SOCIAL</span>
          </h1>

          {/* Gold Line */}
          <div className="gold-line-left w-32 mb-6" />

          {/* Tagline */}
          <p
            data-testid="hero-tagline"
            className="font-outfit text-[#FDFBF7]/80 text-base md:text-lg tracking-[0.15em] uppercase mb-8"
          >
            Eat Fresh &bull; Sip Better &bull; Stay Social
          </p>

          {/* Description */}
          <p className="font-outfit text-[#FDFBF7]/60 text-base leading-relaxed max-w-lg mb-10">
            More than just a caf&eacute; &mdash; a space for mindful indulgence, balanced taste,
            wellness, and experience. A curated experience for every mood.
          </p>

          {/* CTA Button */}
          <a
            href="#menu"
            data-testid="hero-cta-btn"
            className="inline-block font-outfit text-sm tracking-[0.15em] uppercase px-8 py-3.5 border-2 border-[#D4AF37] text-[#D4AF37] rounded-full hover:bg-[#D4AF37] hover:text-[#1A3A3A] transition-all duration-300"
          >
            Explore Our Menu
          </a>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FDFBF7] to-transparent" />
    </section>
  );
};

export default HeroSection;
