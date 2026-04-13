import { useState } from "react";
import { Calculator, Fuel, Users, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const FUEL_PRICES = {
  petrol: 366.41,
  diesel: 385.35,
};

const MILEAGE_MAP: Record<string, number> = {
  bike: 40,
  hatchback: 14,
  sedan: 12,
  suv: 9,
};

export function CostCalculator() {
  const [distance, setDistance] = useState("");
  const [fuelType, setFuelType] = useState("petrol");
  const [vehicleType, setVehicleType] = useState("sedan");
  const [passengers, setPassengers] = useState("4");
  const [result, setResult] = useState<null | { total: number; perSeat: number; savings: number }>(null);

  const calculate = () => {
    const dist = parseFloat(distance);
    const seats = parseInt(passengers);
    if (!dist || !seats) return;

    const mileage = MILEAGE_MAP[vehicleType] || 12;
    const fuelPrice = FUEL_PRICES[fuelType as keyof typeof FUEL_PRICES];
    const fuelNeeded = dist / mileage;
    const totalCost = fuelNeeded * fuelPrice;
    const perSeat = totalCost / seats;
    const savings = totalCost - perSeat;

    setResult({ total: Math.round(totalCost), perSeat: Math.round(perSeat), savings: Math.round(savings) });
  };

  return (
    <Card className="border-2 border-primary/10">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Calculator className="w-5 h-5 text-primary" />
          Fuel Cost Calculator
        </CardTitle>
        <p className="text-sm text-muted-foreground">Calculate fair per-seat cost based on current fuel prices</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Distance (km)</Label>
            <Input type="number" placeholder="e.g. 375" value={distance} onChange={(e) => setDistance(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label>Fuel Type</Label>
            <Select value={fuelType} onValueChange={setFuelType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="petrol">Petrol (Rs. {FUEL_PRICES.petrol})</SelectItem>
                <SelectItem value="diesel">Diesel (Rs. {FUEL_PRICES.diesel})</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Vehicle Type</Label>
            <Select value={vehicleType} onValueChange={setVehicleType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="bike">Bike (40 km/L)</SelectItem>
                <SelectItem value="hatchback">Hatchback (14 km/L)</SelectItem>
                <SelectItem value="sedan">Sedan (12 km/L)</SelectItem>
                <SelectItem value="suv">SUV (9 km/L)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Passengers (incl. driver)</Label>
            <Select value={passengers} onValueChange={setPassengers}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {[2, 3, 4, 5].map((n) => (
                  <SelectItem key={n} value={String(n)}>{n} people</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button onClick={calculate} className="w-full" size="lg">
          <Calculator className="w-4 h-4 mr-2" /> Calculate Cost
        </Button>

        {result && (
          <div className="grid grid-cols-3 gap-3 pt-4 border-t">
            <div className="text-center p-3 bg-muted rounded-xl">
              <Fuel className="w-5 h-5 mx-auto mb-1 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Total Fuel Cost</p>
              <p className="text-lg font-bold text-foreground">Rs. {result.total.toLocaleString()}</p>
            </div>
            <div className="text-center p-3 bg-primary/10 rounded-xl">
              <Users className="w-5 h-5 mx-auto mb-1 text-primary" />
              <p className="text-xs text-muted-foreground">Per Seat</p>
              <p className="text-lg font-bold text-primary">Rs. {result.perSeat.toLocaleString()}</p>
            </div>
            <div className="text-center p-3 bg-accent rounded-xl savings-glow">
              <TrendingDown className="w-5 h-5 mx-auto mb-1 text-accent-foreground" />
              <p className="text-xs text-muted-foreground">You Save</p>
              <p className="text-lg font-bold text-accent-foreground">Rs. {result.savings.toLocaleString()}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
