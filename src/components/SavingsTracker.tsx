import { TrendingUp, MapPin, Users, Car } from "lucide-react";

const stats = [
  { icon: TrendingUp, label: "Total Rides", value: "45,000+", subtitle: "completed safely" },
  { icon: MapPin, label: "Areas Covered", value: "50+", subtitle: "across Karachi" },
  { icon: Users, label: "Active Users", value: "12,000+", subtitle: "and growing" },
  { icon: Car, label: "Avg. Fare Saved", value: "35%", subtitle: "vs rickshaw/taxi" },
];

export function SavingsTracker() {
  return (
    <section className="py-16 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Karachi <span className="text-gradient">Trusts Us</span>
          </h2>
          <p className="text-muted-foreground">See why thousands of Karachiites choose us every day</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 bg-card rounded-2xl shadow-sm card-hover">
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
              <p className="text-2xl sm:text-3xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm font-medium text-foreground mt-1">{stat.label}</p>
              <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
