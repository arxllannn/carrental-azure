import { useParams, Link } from "react-router-dom";
import { mockCars } from "@/data/mockData";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  Star, 
  Users, 
  Settings, 
  Fuel, 
  MapPin,
  Calendar,
  Shield,
  CheckCircle,
  ArrowLeft
} from "lucide-react";

const CarDetails = () => {
  const { id } = useParams();
  const car = mockCars.find(c => c.id === id);

  if (!car) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Car not found</h1>
            <Button asChild>
              <Link to="/cars">Back to Cars</Link>
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Back Button */}
          <Button variant="ghost" className="mb-6" asChild>
            <Link to="/cars">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Cars
            </Link>
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="glass-card overflow-hidden">
                <img 
                  src={car.imageUrl} 
                  alt={`${car.make} ${car.model}`}
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {car.images.slice(0, 3).map((image, index) => (
                  <div key={index} className="glass-card overflow-hidden">
                    <img 
                      src={image} 
                      alt={`${car.make} ${car.model} view ${index + 1}`}
                      className="w-full h-24 object-cover hover:scale-110 transition-transform duration-300 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Car Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gradient mb-2">
                      {car.year} {car.make} {car.model}
                    </h1>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{car.rating}</span>
                        <span className="text-muted-foreground">({car.reviewCount} reviews)</span>
                      </div>
                      <Badge className="capitalize">{car.category}</Badge>
                    </div>
                  </div>
                  <Badge 
                    className={car.available 
                      ? 'bg-success/10 text-success border-success/20' 
                      : 'bg-destructive/10 text-destructive border-destructive/20'
                    }
                  >
                    {car.available ? 'Available' : 'Unavailable'}
                  </Badge>
                </div>

                <p className="text-muted-foreground text-lg mb-6">
                  {car.description}
                </p>

                {/* Price */}
                <div className="glass-card p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-3xl font-bold text-primary">${car.pricePerDay}</span>
                      <span className="text-muted-foreground">/day</span>
                    </div>
                    <Button 
                      variant="primary" 
                      size="lg" 
                      disabled={!car.available}
                      asChild
                    >
                      <Link to={`/cars/${car.id}/book`}>
                        <Calendar className="h-4 w-4 mr-2" />
                        Book Now
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Specifications */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Specifications</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Users className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{car.seats} Seats</p>
                        <p className="text-sm text-muted-foreground">Passenger capacity</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Settings className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium capitalize">{car.transmission}</p>
                        <p className="text-sm text-muted-foreground">Transmission</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Fuel className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium capitalize">{car.fuelType}</p>
                        <p className="text-sm text-muted-foreground">Fuel type</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{car.location}</p>
                        <p className="text-sm text-muted-foreground">Pickup location</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Features */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Features & Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 gap-3">
                    {car.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span>{feature}</span>
                      </div>
                    ))}
                    {car.airConditioning && (
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span>Air Conditioning</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Additional Info */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Protection & Policies
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <p>✓ Comprehensive insurance included</p>
                  <p>✓ 24/7 roadside assistance</p>
                  <p>✓ Free cancellation up to 24 hours before pickup</p>
                  <p>✓ Fuel policy: Return with the same fuel level</p>
                  <p>✓ Mileage: {car.mileage.toLocaleString()} miles</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CarDetails;