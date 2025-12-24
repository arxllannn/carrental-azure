import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockCars } from "@/data/mockData";
import { 
  Search, 
  Star, 
  ArrowRight, 
  Shield, 
  Clock, 
  Award,
  Car,
  Users,
  MapPin,
  Calendar,
  Zap
} from "lucide-react";

const Index = () => {
  const [searchLocation, setSearchLocation] = useState("");

  const featuredCars = mockCars.slice(0, 6);
  
  const categories = [
    { name: "Economy", icon: Car, description: "Budget-friendly options", count: "12+ cars" },
    { name: "Luxury", icon: Star, description: "Premium vehicles", count: "8+ cars" },
    { name: "SUV", icon: Users, description: "Spacious family cars", count: "15+ cars" },
    { name: "Sports", icon: Zap, description: "High-performance rides", count: "6+ cars" }
  ];

  const features = [
    {
      icon: Shield,
      title: "Fully Insured",
      description: "All vehicles come with comprehensive insurance coverage"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer service for your peace of mind"
    },
    {
      icon: Award,
      title: "Premium Fleet",
      description: "Carefully maintained vehicles from top brands"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background/80" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-gradient mb-6 animate-slide-up">
              Drive Your Dreams
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Discover premium car rentals with unmatched quality, competitive prices, and exceptional service.
            </p>
            
            {/* Search Hero Widget */}
            <div className="glass-card p-6 mb-8 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Where do you want to pick up?"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="primary" size="lg" asChild>
                  <Link to="/cars">
                    <Search className="h-4 w-4 mr-2" />
                    Find Cars
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" asChild>
                <Link to="/cars">
                  Explore Fleet
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button variant="glass" size="lg">
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 animate-float">
          <div className="w-20 h-20 rounded-full bg-primary/20 blur-xl" />
        </div>
        <div className="absolute bottom-32 right-16 animate-float" style={{ animationDelay: '2s' }}>
          <div className="w-32 h-32 rounded-full bg-accent/20 blur-xl" />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              Choose Your Category
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From economical daily drivers to luxury sports cars, find the perfect vehicle for any occasion
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <Card key={category.name} className="glass-card group hover:shadow-premium transition-all duration-500 hover:scale-105">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                    <p className="text-muted-foreground text-sm mb-3">{category.description}</p>
                    <Badge variant="secondary">{category.count}</Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
                Featured Vehicles
              </h2>
              <p className="text-lg text-muted-foreground">
                Hand-picked premium cars for your next adventure
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/cars">
                View All Cars
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car, index) => (
              <Card key={car.id} className="glass-card group hover:shadow-premium transition-all duration-500 hover:scale-[1.02] overflow-hidden">
                <div className="relative overflow-hidden">
                  <img 
                    src={car.imageUrl} 
                    alt={`${car.make} ${car.model}`}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-primary/10 text-primary border-primary/20 backdrop-blur-sm">
                      ${car.pricePerDay}/day
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2">{car.year} {car.make} {car.model}</h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{car.seats} seats</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>{car.rating}</span>
                    </div>
                  </div>
                  <Button variant="primary" className="w-full" asChild>
                    <Link to={`/cars/${car.id}`}>
                      <Calendar className="h-4 w-4 mr-2" />
                      View Details
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
              Why Choose DriveRent?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the difference with our premium service and commitment to excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors group-hover:scale-110 duration-300">
                    <IconComponent className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="glass-card p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-6">
              Ready to Hit the Road?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust DriveRent for their transportation needs. 
              Book your perfect ride today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" asChild>
                <Link to="/cars">
                  Browse Cars Now
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/signup">
                  Create Account
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
