import { motion } from "framer-motion";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

const images = [
  { src: gallery1, alt: "Royal red and gold mandap decoration", label: "Royal Mandap" },
  { src: gallery2, alt: "Grand reception tent with chandeliers", label: "Grand Reception" },
  { src: gallery3, alt: "Floral entrance gate decoration", label: "Entrance Gate" },
  { src: gallery4, alt: "Outdoor fairy light tent setup", label: "Outdoor Setup" },
];

const GallerySection = () => (
  <section id="gallery" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="font-body text-primary tracking-[0.2em] uppercase text-sm mb-2">Our Work</p>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
          Wedding Gallery
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className={`relative group overflow-hidden rounded-lg ${
              i % 3 === 0 ? "row-span-2" : ""
            }`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-full object-cover min-h-[200px] group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-end">
              <span className="font-heading text-cream text-lg font-semibold p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                {img.label}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;
