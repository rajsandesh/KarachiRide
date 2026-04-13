import { MapPin, Clock, Car, Users, Shield, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface RideData {
  id: string;
  driver: string;
  avatar: string;
  rating: number;
  from: string;
  to: string;
  date: string;
  time: string;
  vehicle: string;
  vehicleType: "Bike" | "Hatchback" | "Sedan";
  ac: boolean;
  seatsAvailable: number;
  totalSeats: number;
  pricePerSeat: number;
  verified: boolean;
  ladiesOnly?: boolean;
}

export function RideCard({ ride }: { ride: RideData }) {
  return (
    <Card className="card-hover border-2 border-transparent hover:border-primary/20 overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
              {ride.driver[0]}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-card-foreground">{ride.driver}</span>
                {ride.verified && (
                  <Badge variant="verified" className="text-[10px] py-0 px-1.5">
                    <Shield className="w-3 h-3 mr-0.5" /> Verified
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="w-3 h-3 text-chart-3 fill-chart-3" />
                {ride.rating} rating
              </div>
            </div>
          </div>
          {ride.ladiesOnly && (
            <Badge variant="safety" className="text-[10px]">👩 Ladies Only</Badge>
          )}
        </div>

        {/* Route */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex flex-col items-center gap-1">
            <div className="w-2.5 h-2.5 rounded-full bg-primary border-2 border-primary" />
            <div className="w-0.5 h-8 bg-border" />
            <div className="w-2.5 h-2.5 rounded-full bg-destructive border-2 border-destructive" />
          </div>
          <div className="flex-1 space-y-3">
            <div>
              <p className="text-sm font-medium text-card-foreground">{ride.from}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-card-foreground">{ride.to}</p>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
            <Clock className="w-3 h-3" /> {ride.date} • {ride.time}
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
            <Car className="w-3 h-3" /> {ride.vehicle} ({ride.vehicleType}) {ride.ac ? "• AC" : "• Non-AC"}
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
            <Users className="w-3 h-3" /> {ride.seatsAvailable}/{ride.totalSeats} seats
          </div>
        </div>

        {/* Price & Book */}
        <div className="flex items-center justify-between pt-3 border-t">
          <div>
            <span className="text-2xl font-bold text-primary">Rs. {ride.pricePerSeat.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground ml-1">/ seat</span>
          </div>
          <Button size="sm">Book Seat</Button>
        </div>
      </CardContent>
    </Card>
  );
}
