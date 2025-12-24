import { Link } from "react-router-dom";
import { Car } from "@/types/car";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Star, 
  Users, 
  Settings, 
  Fuel, 
  MapPin,
  Calendar,
  Zap,
  Car as CarIcon
} from "lucide-react";

interface CarCardProps {
  car: Car;
}

const CarCard = ({ car }: CarCardProps) => {
  const categoryColors = {
    economy: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    luxury: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    suv: "bg-green-500/10 text-green-400 border-green-500/20",
    sports: "bg-red-500/10 text-red-400 border-red-500/20",
    electric: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
  };

  const categoryIcons = {
    economy: CarIcon,
    luxury: Star,
    suv: Users,
    sports: Zap,
    electric: Zap
  };

  const CategoryIcon = categoryIcons[car.category];

  return (
    <Card className="glass-card group hover:shadow-premium transition-all duration-500 hover:scale-[1.02] overflow-hidden">
      <div className="relative overflow-hidden">
        <img 
          src={car.imageUrl} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Availability Badge */}
        <div className="absolute top-3 left-3">
          <Badge 
            className={`${car.available 
              ? 'bg-success/10 text-success border-success/20' 
              : 'bg-destructive/10 text-destructive border-destructive/20'
            } backdrop-blur-sm`}
          >
            {car.available ? 'Available' : 'Unavailable'}
          </Badge>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 right-3">
          <Badge className={`${categoryColors[car.category]} backdrop-blur-sm capitalize`}>
            <CategoryIcon className="h-3 w-3 mr-1" />
            {car.category}
          </Badge>
        </div>

        {/* Price Overlay */}
        <div className="absolute bottom-3 right-3 glass rounded-lg px-3 py-1">
          <span className="text-lg font-bold text-primary">${car.pricePerDay}</span>
          <span className="text-xs text-muted-foreground">/day</span>
        </div>
      </div>

      <CardContent className="p-6 space-y-4">
        {/* Car Title */}
        <div>
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {car.year} {car.make} {car.model}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{car.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">
              ({car.reviewCount} reviews)
            </span>
          </div>
        </div>

        {/* Car Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span>{car.seats} seats</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Settings className="h-4 w-4" />
            <span className="capitalize">{car.transmission}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Fuel className="h-4 w-4" />
            <span className="capitalize">{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{car.location}</span>
          </div>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-1">
          {car.features.slice(0, 3).map((feature, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {feature}
            </Badge>
          ))}
          {car.features.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{car.features.length - 3} more
            </Badge>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button variant="outline" className="flex-1" asChild>
            <Link to={`/cars/${car.id}`}>
              View Details
            </Link>
          </Button>
          <Button 
            variant="primary" 
            className="flex-1" 
            disabled={!car.available}
            asChild
          >
            <Link to={`/cars/${car.id}/book`}>
              <Calendar className="h-4 w-4 mr-2" />
              Book Now
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CarCard;