import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya & Rahul Sharma",
    location: "Delhi",
    text: "Royal Shaadi made our wedding absolutely magical! The mandap decoration was beyond our imagination. Every guest was mesmerized by the setup.",
    rating: 5,
  },
  {
    name: "Anita & Vikram Patel",
    location: "Mumbai",
    text: "Professional, punctual, and incredibly creative. The Gold package was worth every rupee. They transformed our venue into a palace!",
    rating: 5,
  },
  {
    name: "Sneha & Arjun Reddy",
    location: "Hyderabad",
    text: "We chose the Platinum package and it was a dream come true. The lighting, flowers, and stage design were exceptional. Highly recommended!",
    rating: 5,
  },
];

const TestimonialsSection = () => (
  <section id="testimonials" className="py-24 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="font-body text-primary tracking-[0.2em] uppercase text-sm mb-2">Love Stories</p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
          What Couples Say
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="bg-card rounded-xl p-8 shadow-card relative"
          >
            <Quote size={32} className="text-primary/20 absolute top-6 right-6" />
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} size={16} className="fill-primary text-primary" />
              ))}
            </div>
            <p className="font-body text-foreground/80 mb-6 leading-relaxed">"{t.text}"</p>
            <div>
              <p className="font-heading font-bold text-foreground">{t.name}</p>
              <p className="text-sm font-body text-muted-foreground">{t.location}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
