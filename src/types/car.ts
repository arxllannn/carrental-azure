export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  category: 'economy' | 'luxury' | 'suv' | 'sports' | 'electric';
  pricePerDay: number;
  imageUrl: string;
  images: string[];
  features: string[];
  transmission: 'automatic' | 'manual';
  fuelType: 'gasoline' | 'electric' | 'hybrid';
  seats: number;
  doors: number;
  airConditioning: boolean;
  available: boolean;
  rating: number;
  reviewCount: number;
  location: string;
  mileage: number;
  description: string;
}

export interface Booking {
  id: string;
  carId: string;
  userId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';
  pickupLocation: string;
  dropoffLocation: string;
  createdAt: string;
  car?: Car;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  licenseNumber: string;
  profileImage?: string;
  isAdmin: boolean;
  createdAt: string;
}

export interface CarFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  transmission?: string;
  fuelType?: string;
  seats?: number;
  location?: string;
  available?: boolean;
}