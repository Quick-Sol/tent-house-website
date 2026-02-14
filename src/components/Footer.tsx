const Footer = () => (
  <footer className="bg-foreground text-background py-12">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="font-heading text-xl font-bold text-gold mb-3">✦ Royal Shaadi Tent House</h3>
          <p className="font-body text-background/60 text-sm leading-relaxed">
            Crafting unforgettable wedding experiences across India with premium decorations, mandaps, and venue setups since 2005.
          </p>
        </div>
        <div>
          <h4 className="font-heading font-bold text-background mb-3">Quick Links</h4>
          <div className="space-y-2">
            {["Packages", "Gallery", "Rentals", "Booking", "Contact"].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="block text-sm font-body text-background/60 hover:text-gold transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading font-bold text-background mb-3">We Serve</h4>
          <p className="font-body text-background/60 text-sm leading-relaxed">
            Delhi NCR, Jaipur, Lucknow, Chandigarh, Agra & all across North India. Contact us for destination weddings anywhere in India.
          </p>
        </div>
      </div>
      <div className="border-t border-background/10 pt-6 text-center">
        <p className="text-sm font-body text-background/40">
          © 2026 Royal Shaadi Tent House. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
