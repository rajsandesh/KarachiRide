import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, MapPin, Clock, Car, Star, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — Karachi Rides" },
      { name: "description", content: "Manage your Karachi Rides account, view bookings, and track ride history." },
    ],
  }),
  component: DashboardPage,
});

interface Profile {
  display_name: string | null;
  avatar_url: string | null;
  phone: string | null;
}

interface BookingWithRide {
  id: string;
  status: string;
  booked_at: string;
  rides: {
    from_location: string;
    to_location: string;
    ride_date: string;
    ride_time: string;
    price_per_seat: number;
    profiles: { display_name: string | null } | null;
  } | null;
}

const statusColors: Record<string, string> = {
  confirmed: "bg-primary/10 text-primary",
  completed: "bg-accent text-accent-foreground",
  cancelled: "bg-destructive/10 text-destructive",
};

function DashboardPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading, signOut } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [bookings, setBookings] = useState<BookingWithRide[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate({ to: "/login" });
    }
  }, [isLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (!user) return;

    async function loadData() {
      const [profileRes, bookingsRes] = await Promise.all([
        supabase.from("profiles").select("display_name, avatar_url, phone").eq("user_id", user!.id).single(),
        supabase.from("bookings").select("id, status, booked_at, rides(from_location, to_location, ride_date, ride_time, price_per_seat)").eq("passenger_id", user!.id).order("booked_at", { ascending: false }),
      ]);

      if (profileRes.data) setProfile(profileRes.data);
      if (bookingsRes.data) setBookings(bookingsRes.data as any);
      setLoadingData(false);
    }

    loadData();
  }, [user]);

  const handleLogout = async () => {
    await signOut();
    navigate({ to: "/" });
  };

  if (isLoading || (!isAuthenticated && !isLoading)) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="pt-24 pb-20 flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {profile?.display_name || user?.email}</p>
          </div>
          <Button variant="ghost" size="sm" className="gap-2 text-destructive" onClick={handleLogout}>
            <LogOut className="w-4 h-4" /> Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary">
                  {(profile?.display_name || user?.email || "?")[0].toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-card-foreground">{profile?.display_name || "User"}</h3>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                  {profile?.phone && <p className="text-xs text-muted-foreground">{profile.phone}</p>}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex flex-col items-center justify-center text-center">
              <Car className="w-8 h-8 text-primary mb-2" />
              <p className="text-3xl font-bold text-foreground">{bookings.length}</p>
              <p className="text-sm text-muted-foreground">Total Bookings</p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 flex flex-col items-center justify-center text-center">
              <Star className="w-8 h-8 text-primary mb-2" />
              <p className="text-3xl font-bold text-foreground">—</p>
              <p className="text-sm text-muted-foreground">Your Rating</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Booking History
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loadingData ? (
              <p className="text-muted-foreground text-center py-8">Loading bookings...</p>
            ) : bookings.length === 0 ? (
              <div className="text-center py-8">
                <Car className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
                <p className="text-muted-foreground mb-4">No bookings yet. Find your first ride!</p>
                <Link to="/rides"><Button>Browse Rides</Button></Link>
              </div>
            ) : (
              <div className="space-y-4">
                {bookings.map((booking) => (
                  <div key={booking.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-muted/50 border">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-card-foreground">{booking.rides?.from_location}</span>
                        <span className="text-muted-foreground">→</span>
                        <span className="text-sm font-medium text-card-foreground">{booking.rides?.to_location}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {booking.rides?.ride_date} • {booking.rides?.ride_time}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-foreground">Rs. {booking.rides?.price_per_seat}</span>
                      <Badge className={statusColors[booking.status] || ""}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
