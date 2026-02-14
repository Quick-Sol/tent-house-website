import { motion } from "framer-motion";
import { Armchair, Lamp, Tent, Music, Flower2, UtensilsCrossed } from "lucide-react";

const items = [
  { icon: Tent, name: "Shri Shyam Tent House", price: "From ₹5,000/day", desc: "Premium waterproof tents in all sizes" },
  { icon: Armchair, name: "Furniture Rental", price: "From ₹50/chair", desc: "Royal chairs, sofas, tables & stages" },
  { icon: Lamp, name: "Lighting & LEDs", price: "From ₹8,000", desc: "Chandeliers, fairy lights, LED walls" },
  { icon: Flower2, name: "Floral Décor", price: "From ₹15,000", desc: "Fresh & artificial flower arrangements" },
  { icon: Music, name: "Sound & DJ Setup", price: "From ₹10,000", desc: "Professional sound systems & DJ" },
  { icon: UtensilsCrossed, name: "Catering Setup", price: "From ₹3,000", desc: "Buffet counters, serving items, crockery" },
];

const RentalsSection = () => (
  <section id="rentals" className="py-24 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="font-body text-primary tracking-[0.2em] uppercase text-sm mb-2">Individual Rentals</p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
          Rental Items
        </h2>
        <p className="font-body text-muted-foreground mt-4 max-w-lg mx-auto">
          Rent individual items for any occasion — weddings, receptions, corporate events & more.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {items.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="bg-card rounded-xl p-6 shadow-card hover:shadow-gold transition-shadow duration-300 group"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-gradient-gold group-hover:text-primary-foreground transition-colors duration-300">
              <item.icon size={24} className="text-primary group-hover:text-primary-foreground" />
            </div>
            <h3 className="font-heading text-xl font-bold text-foreground mb-1">{item.name}</h3>
            <p className="text-sm font-body text-muted-foreground mb-2">{item.desc}</p>
            <p className="font-heading text-lg font-bold text-primary">{item.price}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default RentalsSection;
