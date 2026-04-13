import { Link, useNavigate } from "@tanstack/react-router";
import { Car, Menu, X, LogOut } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, signOut, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate({ to: "/" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Car className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">
              Karachi<span className="text-primary">Rides</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Home</Link>
            <Link to="/rides" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Find Rides</Link>
            <Link to="/calculator" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Fare Calculator</Link>
            {isAuthenticated && (
              <Link to="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {!isLoading && (
              isAuthenticated ? (
                <>
                  <span className="text-sm text-muted-foreground">{user?.email?.split("@")[0]}</span>
                  <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1">
                    <LogOut className="w-4 h-4" /> Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login"><Button variant="ghost" size="sm">Login</Button></Link>
                  <Link to="/signup"><Button size="sm">Sign Up</Button></Link>
                </>
              )
            )}
          </div>

          <button className="md:hidden p-2 text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 border-t pt-4 space-y-3">
            <Link to="/" className="block text-sm font-medium text-muted-foreground py-2" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/rides" className="block text-sm font-medium text-muted-foreground py-2" onClick={() => setMobileOpen(false)}>Find Rides</Link>
            <Link to="/calculator" className="block text-sm font-medium text-muted-foreground py-2" onClick={() => setMobileOpen(false)}>Fare Calculator</Link>
            {isAuthenticated && (
              <Link to="/dashboard" className="block text-sm font-medium text-muted-foreground py-2" onClick={() => setMobileOpen(false)}>Dashboard</Link>
            )}
            <div className="flex gap-2 pt-2">
              {isAuthenticated ? (
                <Button variant="ghost" size="sm" className="flex-1 gap-1" onClick={handleLogout}>
                  <LogOut className="w-4 h-4" /> Logout
                </Button>
              ) : (
                <>
                  <Link to="/login" className="flex-1"><Button variant="ghost" size="sm" className="w-full">Login</Button></Link>
                  <Link to="/signup" className="flex-1"><Button size="sm" className="w-full">Sign Up</Button></Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
