import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-wedding.jpg";

const HeroSection = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <img
      src={heroImg}
      alt="Luxury Indian wedding decoration"
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-foreground/50" />

    <div className="relative z-10 text-center px-4 max-w-3xl">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-body text-gold-light tracking-[0.3em] uppercase text-sm mb-4"
      >
        Premium Wedding Decorations
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="font-heading text-5xl md:text-7xl font-bold text-cream mb-6 leading-tight"
      >
        Make Your Dream Wedding Come True
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="font-body text-cream/80 text-lg md:text-xl mb-8 max-w-xl mx-auto"
      >
        Jhunjhunu finest tent house bringing royal elegance to your special day with bespoke mandap, stage & venue decorations.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <a href="#packages">
          <Button size="lg" className="bg-gradient-gold text-primary-foreground font-body font-bold text-base px-8 shadow-gold hover:opacity-90 transition-opacity">
            Explore Packages
          </Button>
        </a>
        <a href="#contact">
          <Button size="lg" variant="outline" className="border-champagne text-cream bg-foreground/20 hover:bg-foreground/40 font-body font-bold text-base px-8">
            Get Free Quote
          </Button>
        </a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
