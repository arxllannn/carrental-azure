import { Link } from "react-router-dom";
import { Car, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="glass-card mt-20 border-t">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-gradient-primary">
                <Car className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-gradient">DriveRent</span>
            </div>
            <p className="text-muted-foreground">
              Premium car rental service with the best fleet and customer experience.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/cars" className="block text-muted-foreground hover:text-primary transition-colors">
                Browse Cars
              </Link>
              <Link to="/bookings" className="block text-muted-foreground hover:text-primary transition-colors">
                My Bookings
              </Link>
              <Link to="/profile" className="block text-muted-foreground hover:text-primary transition-colors">
                Profile
              </Link>
              <Link to="/support" className="block text-muted-foreground hover:text-primary transition-colors">
                Support
              </Link>
            </div>
          </div>

          {/* Car Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Car Categories</h3>
            <div className="space-y-2">
              <Link to="/cars?category=economy" className="block text-muted-foreground hover:text-primary transition-colors">
                Economy
              </Link>
              <Link to="/cars?category=luxury" className="block text-muted-foreground hover:text-primary transition-colors">
                Luxury
              </Link>
              <Link to="/cars?category=suv" className="block text-muted-foreground hover:text-primary transition-colors">
                SUV
              </Link>
              <Link to="/cars?category=sports" className="block text-muted-foreground hover:text-primary transition-colors">
                Sports
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (123) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>123 New York, USA</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2025 DriveRent. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;