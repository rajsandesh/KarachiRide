import { Car } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Car className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-primary-foreground">
                Karachi<span className="text-accent">Rides</span>
              </span>
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              Karachi's trusted ride service. Safe, affordable, and reliable rides across the city.
            </p>
            <p className="text-sm text-primary-foreground/40 mt-2">کراچی رائیڈز — محفوظ اور سستا سفر</p>
          </div>

          {[
            { title: "Services", links: ["Book a Ride", "Fare Calculator", "Ladies-Only Rides", "Corporate"] },
            { title: "Company", links: ["About Us", "Blog", "Careers", "Contact"] },
            { title: "Support", links: ["Help Center", "Terms of Service", "Privacy Policy", "Safety"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-primary-foreground mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-primary-foreground/10 text-center">
          <p className="text-xs text-primary-foreground/40">© 2026 Karachi Rides. All rights reserved. Service limited to Karachi only.</p>
        </div>
      </div>
    </footer>
  );
}
