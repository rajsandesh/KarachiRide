import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { SavingsTracker } from "@/components/SavingsTracker";
import { FeaturesSection } from "@/components/FeaturesSection";
import { RideCard, type RideData } from "@/components/RideCard";
import { CostCalculator } from "@/components/CostCalculator";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Karachi Rides — Your Trusted Ride Service in Karachi" },
      { name: "description", content: "Book affordable, safe rides across Karachi. From DHA to Gulshan, Clifton to Korangi — we've got you covered." },
      { property: "og:title", content: "Karachi Rides — Safe & Affordable Rides" },
      { property: "og:description", content: "Karachi's trusted ride service. Book rides across the city 24/7." },
    ],
  }),
  component: Index,
});

const sampleRides: RideData[] = [
  {
    id: "1", driver: "Ahmed Khan", avatar: "A", rating: 4.8,
    from: "DHA Phase 6 (Bukhari Commercial)", to: "Saddar (Empress Market)",
    date: "Apr 15", time: "8:00 AM", vehicle: "Honda Civic", vehicleType: "Sedan",
    ac: true, seatsAvailable: 2, totalSeats: 4, pricePerSeat: 450, verified: true,
  },
  {
    id: "2", driver: "Fatima Noor", avatar: "F", rating: 4.9,
    from: "Gulshan-e-Iqbal (Block 13)", to: "Clifton (Boat Basin)",
    date: "Apr 15", time: "9:00 AM", vehicle: "Suzuki Swift", vehicleType: "Hatchback",
    ac: true, seatsAvailable: 1, totalSeats: 3, pricePerSeat: 350, verified: true, ladiesOnly: true,
  },
  {
    id: "3", driver: "Usman Ali", avatar: "U", rating: 4.5,
    from: "North Nazimabad (Block H)", to: "Korangi Industrial Area",
    date: "Apr 16", time: "7:30 AM", vehicle: "Toyota Corolla", vehicleType: "Sedan",
    ac: true, seatsAvailable: 3, totalSeats: 4, pricePerSeat: 400, verified: false,
  },
  {
    id: "4", driver: "Bilal Rasheed", avatar: "B", rating: 4.7,
    from: "PECHS (Block 2)", to: "Malir Cantt",
    date: "Apr 15", time: "6:00 PM", vehicle: "Honda CD 70", vehicleType: "Bike",
    ac: false, seatsAvailable: 1, totalSeats: 1, pricePerSeat: 150, verified: true,
  },
];

function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <SavingsTracker />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              Available <span className="text-gradient">Rides</span>
            </h2>
            <p className="text-muted-foreground">Recent rides posted by verified drivers across Karachi</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {sampleRides.map((ride) => (
                <RideCard key={ride.id} ride={ride} />
              ))}
            </div>
            <div className="space-y-6">
              <CostCalculator />
            </div>
          </div>
        </div>
      </section>

      <FeaturesSection />
      <Footer />
    </div>
  );
}
