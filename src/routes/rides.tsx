import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RideCard, type RideData } from "@/components/RideCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search, Filter, Car } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/rides")({
  head: () => ({
    meta: [
      { title: "Find Rides — Karachi Rides" },
      { name: "description", content: "Browse available rides across Karachi. Filter by area, vehicle type, and price." },
      { property: "og:title", content: "Find Rides — Karachi Rides" },
      { property: "og:description", content: "Browse affordable rides across Karachi." },
    ],
  }),
  component: RidesPage,
});

const allRides: RideData[] = [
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
  {
    id: "5", driver: "Sara Malik", avatar: "S", rating: 4.6,
    from: "Gulistan-e-Jauhar (Block 14)", to: "Tariq Road",
    date: "Apr 16", time: "10:00 AM", vehicle: "Suzuki Alto", vehicleType: "Hatchback",
    ac: false, seatsAvailable: 2, totalSeats: 3, pricePerSeat: 200, verified: true, ladiesOnly: true,
  },
  {
    id: "6", driver: "Hassan Raza", avatar: "H", rating: 4.3,
    from: "Nazimabad (No. 3 Chowrangi)", to: "Port Grand (Native Jetty Bridge)",
    date: "Apr 17", time: "4:00 PM", vehicle: "Toyota Yaris", vehicleType: "Sedan",
    ac: true, seatsAvailable: 3, totalSeats: 4, pricePerSeat: 350, verified: true,
  },
];

function RidesPage() {
  const [vehicleFilter, setVehicleFilter] = useState("all");
  const [ladiesOnly, setLadiesOnly] = useState(false);

  const filtered = allRides.filter((r) => {
    if (vehicleFilter !== "all" && r.vehicleType !== vehicleFilter) return false;
    if (ladiesOnly && !r.ladiesOnly) return false;
    return true;
  });

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Find a Ride</h1>
        <p className="text-muted-foreground mb-8">Browse available rides across Karachi</p>

        <div className="flex flex-wrap gap-4 mb-8 p-4 bg-card rounded-xl border">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search areas..." className="pl-10" />
          </div>
          <Select value={vehicleFilter} onValueChange={setVehicleFilter}>
            <SelectTrigger className="w-[160px]">
              <Car className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Vehicle" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Vehicles</SelectItem>
              <SelectItem value="Bike">Bike</SelectItem>
              <SelectItem value="Hatchback">Hatchback</SelectItem>
              <SelectItem value="Sedan">Sedan</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant={ladiesOnly ? "default" : "outline"}
            onClick={() => setLadiesOnly(!ladiesOnly)}
            className="gap-2"
          >
            👩 Ladies Only
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((ride) => (
            <RideCard key={ride.id} ride={ride} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Filter className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground">No rides match your filters. Try adjusting them.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
