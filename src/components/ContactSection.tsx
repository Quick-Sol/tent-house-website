import { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !msg) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    toast({ title: "Message Sent! ✉️", description: "We'll respond within 24 hours." });
    setName(""); setEmail(""); setMsg("");
  };

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-primary tracking-[0.2em] uppercase text-sm mb-2">Get In Touch</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">Contact Us</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-6">
            <h3 className="font-heading text-2xl font-bold text-foreground">Let's Plan Your Perfect Day</h3>
            <p className="font-body text-muted-foreground">
              Visit our showroom or reach out — we're happy to discuss your vision and provide a free quote.
            </p>
            <div className="space-y-4">
              {[
                { icon: MapPin, text: "123 Wedding Lane, Chandni Chowk, Delhi 110006" },
                { icon: Phone, text: "+91 98765 43210" },
                { icon: Mail, text: "info@royalshaadi.com" },
                { icon: Clock, text: "Mon–Sat: 10 AM – 8 PM" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  <p className="font-body text-foreground/80 pt-2 text-sm">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-card space-y-4">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" className="font-body" />
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" type="email" className="font-body" />
            <Textarea value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Your message..." className="font-body min-h-[120px]" />
            <Button type="submit" className="w-full bg-gradient-gold text-primary-foreground font-body font-bold shadow-gold hover:opacity-90 transition-opacity">
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
