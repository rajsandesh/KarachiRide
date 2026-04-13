import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Car, MapPin, DollarSign, Search, Shield, Trash2 } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel — Karachi Rides" },
      { name: "description", content: "Manage rides, users, and bookings for Karachi Rides." },
    ],
  }),
  component: AdminPage,
});

const mockStats = [
  { icon: Users, label: "Total Users", value: "12,450", change: "+120 this week" },
  { icon: Car, label: "Active Rides", value: "342", change: "+28 today" },
  { icon: MapPin, label: "Areas Covered", value: "52", change: "All Karachi" },
  { icon: DollarSign, label: "Revenue (Month)", value: "Rs. 2.8M", change: "+15% vs last month" },
];

const mockUsers = [
  { id: "U001", name: "Ahmed Khan", email: "ahmed@email.com", role: "Passenger", rides: 23, status: "active" },
  { id: "U002", name: "Fatima Noor", email: "fatima@email.com", role: "Driver", rides: 89, status: "active" },
  { id: "U003", name: "Bilal Rasheed", email: "bilal@email.com", role: "Driver", rides: 45, status: "suspended" },
  { id: "U004", name: "Sara Malik", email: "sara@email.com", role: "Passenger", rides: 12, status: "active" },
];

const mockRides = [
  { id: "R001", driver: "Fatima Noor", from: "DHA Phase 5", to: "Gulshan Block 13", date: "Apr 15", fare: 350, status: "active" },
  { id: "R002", driver: "Imran Shah", from: "Clifton Block 9", to: "Saddar", date: "Apr 15", fare: 300, status: "active" },
  { id: "R003", driver: "Hassan Raza", from: "North Nazimabad", to: "Korangi", date: "Apr 14", fare: 450, status: "completed" },
  { id: "R004", driver: "Bilal Rasheed", from: "PECHS", to: "Malir", date: "Apr 14", fare: 400, status: "cancelled" },
];

function AdminPage() {
  const [tab, setTab] = useState<"users" | "rides">("users");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-muted-foreground">Manage Karachi Rides platform</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {mockStats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <stat.icon className="w-6 h-6 text-primary mb-2" />
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm font-medium text-foreground">{stat.label}</p>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mb-6">
          <Button variant={tab === "users" ? "default" : "outline"} onClick={() => setTab("users")} className="gap-2">
            <Users className="w-4 h-4" /> Users
          </Button>
          <Button variant={tab === "rides" ? "default" : "outline"} onClick={() => setTab("rides")} className="gap-2">
            <Car className="w-4 h-4" /> Rides
          </Button>
        </div>

        {/* Search */}
        <div className="relative max-w-sm mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder={`Search ${tab}...`} className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>

        {/* Users Table */}
        {tab === "users" && (
          <Card>
            <CardHeader>
              <CardTitle>Registered Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left">
                      <th className="pb-3 font-medium text-muted-foreground">Name</th>
                      <th className="pb-3 font-medium text-muted-foreground">Email</th>
                      <th className="pb-3 font-medium text-muted-foreground">Role</th>
                      <th className="pb-3 font-medium text-muted-foreground">Rides</th>
                      <th className="pb-3 font-medium text-muted-foreground">Status</th>
                      <th className="pb-3 font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.filter((u) => u.name.toLowerCase().includes(searchQuery.toLowerCase())).map((user) => (
                      <tr key={user.id} className="border-b last:border-0">
                        <td className="py-3 font-medium text-card-foreground">{user.name}</td>
                        <td className="py-3 text-muted-foreground">{user.email}</td>
                        <td className="py-3"><Badge variant="outline">{user.role}</Badge></td>
                        <td className="py-3 text-muted-foreground">{user.rides}</td>
                        <td className="py-3">
                          <Badge className={user.status === "active" ? "bg-accent text-accent-foreground" : "bg-destructive/10 text-destructive"}>
                            {user.status}
                          </Badge>
                        </td>
                        <td className="py-3">
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Rides Table */}
        {tab === "rides" && (
          <Card>
            <CardHeader>
              <CardTitle>All Rides</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left">
                      <th className="pb-3 font-medium text-muted-foreground">ID</th>
                      <th className="pb-3 font-medium text-muted-foreground">Driver</th>
                      <th className="pb-3 font-medium text-muted-foreground">Route</th>
                      <th className="pb-3 font-medium text-muted-foreground">Date</th>
                      <th className="pb-3 font-medium text-muted-foreground">Fare</th>
                      <th className="pb-3 font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockRides.filter((r) => r.driver.toLowerCase().includes(searchQuery.toLowerCase())).map((ride) => (
                      <tr key={ride.id} className="border-b last:border-0">
                        <td className="py-3 font-mono text-xs text-muted-foreground">{ride.id}</td>
                        <td className="py-3 font-medium text-card-foreground">{ride.driver}</td>
                        <td className="py-3 text-muted-foreground">{ride.from} → {ride.to}</td>
                        <td className="py-3 text-muted-foreground">{ride.date}</td>
                        <td className="py-3 font-medium text-foreground">Rs. {ride.fare}</td>
                        <td className="py-3">
                          <Badge className={
                            ride.status === "active" ? "bg-primary/10 text-primary" :
                            ride.status === "completed" ? "bg-accent text-accent-foreground" :
                            "bg-destructive/10 text-destructive"
                          }>
                            {ride.status}
                          </Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
      <Footer />
    </div>
  );
}
