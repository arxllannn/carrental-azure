import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { mockCars } from "@/data/mockData";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { toast } from "sonner";
import { format, differenceInDays, addDays } from "date-fns";
import { 
  CalendarIcon, 
  ArrowLeft, 
  MapPin, 
  CreditCard,
  Shield,
  Clock,
  CheckCircle
} from "lucide-react";

const BookCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = mockCars.find(c => c.id === id);
  
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [pickupLocation, setPickupLocation] = useState(car?.location || "");
  const [dropoffLocation, setDropoffLocation] = useState(car?.location || "");

  const totalDays = startDate && endDate ? differenceInDays(endDate, startDate) : 0;
  const totalPrice = car ? totalDays * car.pricePerDay : 0;
  const taxes = totalPrice * 0.1; // 10% tax
  const finalTotal = totalPrice + taxes;

  const handleBooking = () => {
    if (!startDate || !endDate || !pickupLocation || !dropoffLocation) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (totalDays <= 0) {
      toast.error("End date must be after start date");
      return;
    }

    // Note: In a real app, this would make an API call to Supabase
    toast.success("Booking request submitted! You'll receive a confirmation email shortly.");
    
    // Redirect to bookings page after a delay
    setTimeout(() => {
      navigate("/bookings");
    }, 2000);
  };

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
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Button variant="ghost" asChild>
              <Link to={`/cars/${car.id}`}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Details
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gradient">Book Your Rental</h1>
              <p className="text-muted-foreground">{car.year} {car.make} {car.model}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Rental Dates */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="h-5 w-5" />
                    Rental Dates
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Pickup Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {startDate ? format(startDate, "PPP") : "Select date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={startDate}
                            onSelect={setStartDate}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Return Date</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {endDate ? format(endDate, "PPP") : "Select date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={endDate}
                            onSelect={setEndDate}
                            disabled={(date) => !startDate || date <= startDate}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pickup & Dropoff */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Pickup & Dropoff
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Pickup Location</Label>
                    <Input
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      placeholder="Enter pickup location"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Dropoff Location</Label>
                    <Input
                      value={dropoffLocation}
                      onChange={(e) => setDropoffLocation(e.target.value)}
                      placeholder="Enter dropoff location"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Payment Info Placeholder */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Payment Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <Shield className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="mb-2">Secure payment processing requires</p>
                    <p className="font-medium">Supabase integration for backend functionality</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <Card className="glass-card sticky top-8">
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Car Info */}
                  <div className="flex gap-3">
                    <img 
                      src={car.imageUrl} 
                      alt={`${car.make} ${car.model}`}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <p className="font-medium">{car.year} {car.make} {car.model}</p>
                      <p className="text-sm text-muted-foreground">{car.category}</p>
                      <p className="text-sm font-medium text-primary">${car.pricePerDay}/day</p>
                    </div>
                  </div>

                  <Separator />

                  {/* Rental Details */}
                  {startDate && endDate && (
                    <>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Pickup:</span>
                          <span>{format(startDate, "MMM dd, yyyy")}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Return:</span>
                          <span>{format(endDate, "MMM dd, yyyy")}</span>
                        </div>
                        <div className="flex justify-between font-medium">
                          <span>Duration:</span>
                          <span>{totalDays} day{totalDays !== 1 ? 's' : ''}</span>
                        </div>
                      </div>

                      <Separator />

                      {/* Price Breakdown */}
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Rental ({totalDays} days)</span>
                          <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Taxes & Fees</span>
                          <span>${taxes.toFixed(2)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total</span>
                          <span>${finalTotal.toFixed(2)}</span>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Booking Button */}
                  <Button 
                    variant="primary" 
                    className="w-full" 
                    onClick={handleBooking}
                    disabled={!startDate || !endDate || totalDays <= 0}
                  >
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Confirm Booking
                  </Button>

                  {/* Features */}
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-success" />
                      <span>Free cancellation (24h)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-3 w-3 text-success" />
                      <span>Full insurance included</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3 text-success" />
                      <span>24/7 support</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BookCar;