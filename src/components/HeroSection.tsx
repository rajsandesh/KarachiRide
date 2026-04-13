import { Search, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import heroBg from "@/assets/hero-bg.jpg";

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Karachi cityscape" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 hero-gradient opacity-85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-savings animate-pulse" />
            <span className="text-sm text-primary-foreground/90">Karachi's #1 Ride Service — Safe & Affordable</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-4">
            Your Ride,<br />
            <span className="text-accent">Across Karachi</span>
          </h1>
          <p className="text-lg text-primary-foreground/80 mb-3 max-w-lg">
            Book affordable, safe rides anywhere in Karachi. From DHA to Gulshan, Clifton to Korangi — we've got you covered.
          </p>
          <p className="text-sm text-primary-foreground/60 mb-8">
            Serving all major areas of Karachi • Available 24/7
          </p>
        </div>

        <div className="max-w-4xl bg-card/95 backdrop-blur-lg rounded-2xl shadow-2xl p-6 mt-2">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
              <Input placeholder="Pickup (e.g. DHA Phase 6)" className="pl-10 h-12 border-2 focus-visible:ring-primary" />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-destructive" />
              <Input placeholder="Dropoff (e.g. Saddar)" className="pl-10 h-12 border-2 focus-visible:ring-primary" />
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input type="date" className="pl-10 h-12 border-2 focus-visible:ring-primary" />
            </div>
            <Button size="lg" className="h-12 text-base gap-2">
              <Search className="w-4 h-4" />
              Find Rides
            </Button>
          </div>
          <div className="flex flex-wrap gap-3 mt-4">
            <span className="text-xs text-muted-foreground">Popular:</span>
            {["DHA → Gulshan", "Clifton → Saddar", "North Nazimabad → Korangi", "Gulistan-e-Jauhar → PECHS"].map((route) => (
              <button key={route} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full hover:bg-accent transition-colors">
                {route}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
