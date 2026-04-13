import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CostCalculator } from "@/components/CostCalculator";

export const Route = createFileRoute("/calculator")({
  head: () => ({
    meta: [
      { title: "Fare Calculator — Karachi Rides" },
      { name: "description", content: "Estimate your ride fare across Karachi based on distance and vehicle type." },
      { property: "og:title", content: "Fare Calculator — Karachi Rides" },
      { property: "og:description", content: "Calculate fair ride costs for your Karachi commute." },
    ],
  }),
  component: CalculatorPage,
});

function CalculatorPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-24 pb-20 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Fare Calculator</h1>
        <p className="text-muted-foreground mb-8">
          Estimate your ride fare based on distance and vehicle type within Karachi
        </p>
        <CostCalculator />
      </div>
      <Footer />
    </div>
  );
}
