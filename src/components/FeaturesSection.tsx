import { Shield, MapPin, Users, Calculator, CreditCard, Clock } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Verified Drivers",
    description: "Every driver is background-checked and verified. Your safety is our top priority.",
  },
  {
    icon: MapPin,
    title: "All of Karachi",
    description: "From DHA to Korangi, Clifton to North Karachi — we cover every corner of the city.",
  },
  {
    icon: Calculator,
    title: "Transparent Fares",
    description: "Know your fare upfront. No hidden charges, no surge pricing surprises.",
  },
  {
    icon: Users,
    title: "Ladies-Only Rides",
    description: "Dedicated women drivers for ladies-only rides. Safe and comfortable travel.",
  },
  {
    icon: CreditCard,
    title: "Easy Payments",
    description: "Pay via JazzCash, Easypaisa, bank transfer, or cash — your choice.",
  },
  {
    icon: Clock,
    title: "24/7 Available",
    description: "Book rides anytime — early morning office commute or late night airport pickup.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Why Choose <span className="text-gradient">Karachi Rides</span>?
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">Built for Karachi, by Karachiites — addressing the real challenges of daily commuting</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="p-6 rounded-2xl bg-card border-2 border-transparent hover:border-primary/10 card-hover">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
