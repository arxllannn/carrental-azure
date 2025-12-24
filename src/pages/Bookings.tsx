import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockBookings } from "@/data/mockData";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Car, 
  CheckCircle, 
  XCircle,
  AlertCircle
} from "lucide-react";
import { format } from "date-fns";

const Bookings = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success/10 text-success border-success/20';
      case 'pending':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'active':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'completed':
        return 'bg-muted/50 text-muted-foreground border-muted/20';
      case 'cancelled':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted/50 text-muted-foreground border-muted/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'active':
        return <Car className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  // Note: This would normally require authentication
  const requiresAuth = mockBookings.length === 0;

  if (requiresAuth) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-hero">
          <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <div className="glass-card p-12">
              <Car className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-gradient mb-4">
                Your Bookings
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Sign in to view and manage your car rental bookings
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" asChild>
                  <Link to="/login">Sign In</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/signup">Create Account</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-hero">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gradient mb-4">
              My Bookings
            </h1>
            <p className="text-lg text-muted-foreground">
              Manage your current and past car rentals
            </p>
          </div>

          {/* Bookings List */}
          <div className="space-y-6">
            {mockBookings.map((booking) => (
              <Card key={booking.id} className="glass-card">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2 mb-2">
                        <Car className="h-5 w-5" />
                        Booking #{booking.id.toUpperCase()}
                      </CardTitle>
                      <p className="text-muted-foreground">
                        Booked on {format(new Date(booking.createdAt), "MMM dd, yyyy")}
                      </p>
                    </div>
                    <Badge className={getStatusColor(booking.status)}>
                      {getStatusIcon(booking.status)}
                      <span className="ml-1 capitalize">{booking.status}</span>
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  {/* Car Details */}
                  {booking.car && (
                    <div className="flex gap-4">
                      <img 
                        src={booking.car.imageUrl} 
                        alt={`${booking.car.make} ${booking.car.model}`}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">
                          {booking.car.year} {booking.car.make} {booking.car.model}
                        </h3>
                        <p className="text-muted-foreground capitalize mb-2">
                          {booking.car.category} • {booking.car.transmission}
                        </p>
                        <div className="flex items-center gap-1 text-sm">
                          <span className="font-medium">${booking.car.pricePerDay}/day</span>
                          <span className="text-muted-foreground">• Rating: {booking.car.rating}/5</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <Separator />

                  {/* Booking Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Pickup Date</span>
                      </div>
                      <p className="font-medium">
                        {format(new Date(booking.startDate), "MMM dd, yyyy")}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Return Date</span>
                      </div>
                      <p className="font-medium">
                        {format(new Date(booking.endDate), "MMM dd, yyyy")}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>Pickup Location</span>
                      </div>
                      <p className="font-medium">{booking.pickupLocation}</p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>Dropoff Location</span>
                      </div>
                      <p className="font-medium">{booking.dropoffLocation}</p>
                    </div>
                  </div>

                  <Separator />

                  {/* Total and Actions */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-2xl font-bold text-primary">
                        ${booking.totalPrice.toFixed(2)}
                      </p>
                      <p className="text-sm text-muted-foreground">Total Amount</p>
                    </div>
                    
                    <div className="flex gap-2">
                      {booking.car && (
                        <Button variant="outline" asChild>
                          <Link to={`/cars/${booking.carId}`}>
                            View Car
                          </Link>
                        </Button>
                      )}
                      
                      {booking.status === 'confirmed' && (
                        <Button variant="outline">
                          Cancel Booking
                        </Button>
                      )}
                      
                      {booking.status === 'completed' && (
                        <Button variant="primary">
                          Book Again
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {mockBookings.length === 0 && (
            <div className="glass-card p-12 text-center">
              <Car className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
              <h3 className="text-xl font-semibold mb-2">No bookings yet</h3>
              <p className="text-muted-foreground mb-6">
                Ready to start your next adventure? Browse our car collection.
              </p>
              <Button variant="primary" asChild>
                <Link to="/cars">Browse Cars</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Bookings;