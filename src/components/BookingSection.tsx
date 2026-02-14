import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const BookingSection = () => {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pkg, setPkg] = useState("");
  const [guests, setGuests] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !date || !pkg) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
    toast({
      title: "Booking Request Submitted! 🎉",
      description: "We'll contact you within 24 hours to confirm your booking.",
    });
    setName(""); setPhone(""); setDate(undefined); setPkg(""); setGuests(""); setMessage("");
  };

  return (
    <section id="booking" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <p className="font-body text-primary tracking-[0.2em] uppercase text-sm mb-2">Reserve Your Date</p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            Book Your Wedding
          </h2>
          <p className="font-body text-muted-foreground mt-4">
            Fill in the details below and our team will get back to you with a personalized quote.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-card space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-body font-medium text-foreground mb-1 block">Full Name *</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="font-body" />
            </div>
            <div>
              <label className="text-sm font-body font-medium text-foreground mb-1 block">Phone Number *</label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98765 43210" className="font-body" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-body font-medium text-foreground mb-1 block">Event Date *</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start text-left font-body", !date && "text-muted-foreground")}>
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(d) => d < new Date()}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div>
              <label className="text-sm font-body font-medium text-foreground mb-1 block">Package *</label>
              <Select value={pkg} onValueChange={setPkg}>
                <SelectTrigger className="font-body">
                  <SelectValue placeholder="Select package" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="silver">Silver — ₹75,000</SelectItem>
                  <SelectItem value="gold">Gold — ₹1,50,000</SelectItem>
                  <SelectItem value="platinum">Platinum — ₹3,00,000</SelectItem>
                  <SelectItem value="custom">Custom Package</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="text-sm font-body font-medium text-foreground mb-1 block">Expected Guests</label>
            <Input value={guests} onChange={(e) => setGuests(e.target.value)} placeholder="e.g. 500" className="font-body" />
          </div>

          <div>
            <label className="text-sm font-body font-medium text-foreground mb-1 block">Special Requirements</label>
            <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your dream wedding setup..." className="font-body min-h-[100px]" />
          </div>

          <Button type="submit" size="lg" className="w-full bg-gradient-gold text-primary-foreground font-body font-bold text-base shadow-gold hover:opacity-90 transition-opacity">
            <Send size={18} className="mr-2" /> Submit Booking Request
          </Button>
          <p className="text-xs text-center text-muted-foreground font-body">
            💳 Razorpay payment link will be shared after confirmation
          </p>
        </form>
      </div>
    </section>
  );
};

export default BookingSection;
