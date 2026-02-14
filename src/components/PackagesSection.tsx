import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const packages = [
  {
    name: "Silver",
    price: "₹75,000",
    description: "Perfect for intimate ceremonies",
    features: [
      "Basic Mandap Decoration",
      "200 Chair & Table Setup",
      "Standard Lighting",
      "Entrance Gate Decoration",
      "Basic Flower Arrangements",
    ],
    popular: false,
  },
  {
    name: "Gold",
    price: "₹1,50,000",
    description: "Most popular for grand weddings",
    features: [
      "Premium Mandap with Flowers",
      "500 Chair & Table Setup",
      "Crystal Chandelier Lighting",
      "Grand Entrance Gate",
      "Stage Decoration",
      "Theme-Based Draping",
      "Wedding Car Decoration",
    ],
    popular: true,
  },
  {
    name: "Platinum",
    price: "₹3,00,000",
    description: "The ultimate royal experience",
    features: [
      "Royal Mandap with Imported Flowers",
      "Unlimited Seating Setup",
      "Designer LED & Chandeliers",
      "5-Point Decoration Coverage",
      "Complete Venue Theming",
      "Fireworks & Special Effects",
      "Dedicated Event Manager",
      "Bridal Room Setup",
    ],
    popular: false,
  },
];

const PackagesSection = () => (
  <section id="packages" className="py-24 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="font-body text-primary tracking-[0.2em] uppercase text-sm mb-2">Our Packages</p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
          Wedding Decoration Packages
        </h2>
        <p className="font-body text-muted-foreground mt-4 max-w-lg mx-auto">
          Choose from our carefully crafted packages or customize your own dream wedding setup.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className={`relative rounded-xl p-8 shadow-card ${
              pkg.popular
                ? "bg-gradient-gold text-primary-foreground ring-2 ring-primary scale-105"
                : "bg-card text-card-foreground"
            }`}
          >
            {pkg.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-body font-bold px-4 py-1 rounded-full flex items-center gap-1">
                <Star size={12} /> Most Popular
              </span>
            )}
            <h3 className="font-heading text-2xl font-bold mb-1">{pkg.name}</h3>
            <p className={`text-sm font-body mb-4 ${pkg.popular ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
              {pkg.description}
            </p>
            <p className="font-heading text-4xl font-bold mb-6">
              {pkg.price}
              <span className={`text-base font-body font-normal ${pkg.popular ? "text-primary-foreground/70" : "text-muted-foreground"}`}> onwards</span>
            </p>
            <ul className="space-y-3 mb-8">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm font-body">
                  <Check size={16} className="mt-0.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <a href="#booking">
              <Button
                className={`w-full font-body font-bold ${
                  pkg.popular
                    ? "bg-card text-card-foreground hover:bg-card/90"
                    : "bg-gradient-gold text-primary-foreground hover:opacity-90"
                }`}
              >
                Book This Package
              </Button>
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PackagesSection;
