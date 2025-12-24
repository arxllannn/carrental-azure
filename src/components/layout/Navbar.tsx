import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Car, User, Calendar, Settings } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="glass fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 rounded-xl bg-gradient-primary group-hover:shadow-glow transition-all duration-300">
            <Car className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-gradient hidden sm:inline">
            DriveRent
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          <Button variant="ghost" asChild>
            <Link to="/cars">Browse Cars</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/bookings">My Bookings</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/profile">Profile</Link>
          </Button>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" asChild>
            <Link to="/login">Login</Link>
          </Button>
          <Button variant="primary" asChild>
            <Link to="/signup">Sign Up</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-border">
          <div className="flex flex-col gap-2 pt-4">
            <Button variant="ghost" asChild className="justify-start">
              <Link to="/cars" onClick={() => setIsMenuOpen(false)}>
                <Car className="h-4 w-4 mr-2" />
                Browse Cars
              </Link>
            </Button>
            <Button variant="ghost" asChild className="justify-start">
              <Link to="/bookings" onClick={() => setIsMenuOpen(false)}>
                <Calendar className="h-4 w-4 mr-2" />
                My Bookings
              </Link>
            </Button>
            <Button variant="ghost" asChild className="justify-start">
              <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                <User className="h-4 w-4 mr-2" />
                Profile
              </Link>
            </Button>
            <div className="border-t border-border my-2 pt-2">
              <Button variant="ghost" asChild className="justify-start w-full mb-2">
                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  Login
                </Link>
              </Button>
              <Button variant="primary" asChild className="w-full">
                <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                  Sign Up
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;