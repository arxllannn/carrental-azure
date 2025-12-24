import { Car, Booking } from "@/types/car";

export const mockCars: Car[] = [
  {
    id: "1",
    make: "Tesla",
    model: "Model S",
    year: 2024,
    category: "luxury",
    pricePerDay: 150,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAQ9JsmTH7tu4qyxMNozw0IVm6vMYEhhlqBw&s",
    images: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6FnO7TObvHYoOm8j2QYZmlvRbzi8EzzrytQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV2kpu3EWsn54F49YLpxyr2HvoN4TrljbT4g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdSN2a2z5RXMzc4xuobJwwan0YEfSXcV-TWg&s"
    ],
    features: ["Autopilot", "Premium Audio", "Panoramic Roof", "Heated Seats"],
    transmission: "automatic",
    fuelType: "electric",
    seats: 5,
    doors: 4,
    airConditioning: true,
    available: true,
    rating: 4.9,
    reviewCount: 234,
    location: "Downtown",
    mileage: 0,
    description: "Experience the future of driving with the Tesla Model S. Premium electric luxury sedan with autopilot capabilities."
  },
  {
    id: "2",
    make: "BMW",
    model: "X5",
    year: 2023,
    category: "suv",
    pricePerDay: 120,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTURcVwUZpeevy98-yZrJW3cCZImGoUtIcgbQ&s",
    images: [
      "https://www.bmwusa.com/content/dam/bmwusa/X/mobiles/2023-x5-suv.png",
      "https://www.bmwusa.com/content/dam/bmwusa/X/gallery/2023-bmw-x5-exterior-01.png",
      "https://www.bmwusa.com/content/dam/bmwusa/X/gallery/2023-bmw-x5-interior-01.png"
    ],
    features: ["All-Wheel Drive", "Premium Interior", "Navigation", "Bluetooth"],
    transmission: "automatic",
    fuelType: "gasoline",
    seats: 7,
    doors: 4,
    airConditioning: true,
    available: true,
    rating: 4.7,
    reviewCount: 156,
    location: "Airport",
    mileage: 15000,
    description: "Spacious and powerful BMW X5 SUV perfect for family trips and adventures."
  },
  {
    id: "3",
    make: "Toyota",
    model: "Camry",
    year: 2023,
    category: "economy",
    pricePerDay: 60,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAeYa-JbajR1UvvR6uh8hgAjrF7hPlbR-Y3g&s",
    images: [
      "https://www.toyota.com/imgix/responsive/images/gallery/photos-videos/2023/camry/xse-v6/3T3/1.png",
      "https://www.toyota.com/imgix/responsive/images/gallery/photos-videos/2023/camry/xse-v6/3T3/2.png",
      "https://www.toyota.com/imgix/responsive/images/gallery/photos-videos/2023/camry/xse-v6/3T3/3.png"
    ],
    features: ["Fuel Efficient", "Reliable", "Comfortable", "Safety Features"],
    transmission: "automatic",
    fuelType: "gasoline",
    seats: 5,
    doors: 4,
    airConditioning: true,
    available: true,
    rating: 4.5,
    reviewCount: 89,
    location: "City Center",
    mileage: 25000,
    description: "Reliable and economical Toyota Camry, perfect for city driving and long trips."
  },
  {
    id: "4",
    make: "Porsche",
    model: "911",
    year: 2024,
    category: "sports",
    pricePerDay: 300,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPn_M5Ty0mKp_dQ3p5-DQgjy_wqwj42RaBtg&s",
    images: [
      "https://files.porsche.com/filestore/image/multimedia/none/992-911-modelimage-sideshot/model/d0a1a3cf-c5a3-11ea-80c4-005056bbdc38;sJ/porsche-model.png",
      "https://files.porsche.com/filestore/image/multimedia/none/992-911-carrera-4s-modelimage-sideshot/model/29ac27ff-c5a3-11ea-80c4-005056bbdc38;sJ/porsche-model.png",
      "https://files.porsche.com/filestore/image/multimedia/none/992-911-carrera-s-modelimage-sideshot/model/05b5f3b5-c5a3-11ea-80c4-005056bbdc38;sJ/porsche-model.png"
    ],
    features: ["Sport Mode", "Premium Sound", "Racing Seats", "Performance Tires"],
    transmission: "manual",
    fuelType: "gasoline",
    seats: 2,
    doors: 2,
    airConditioning: true,
    available: true,
    rating: 5.0,
    reviewCount: 45,
    location: "Luxury District",
    mileage: 5000,
    description: "Pure driving excitement with the iconic Porsche 911. Perfect for special occasions."
  },
  {
    id: "5",
    make: "Audi",
    model: "e-tron GT",
    year: 2024,
    category: "electric",
    pricePerDay: 200,
    imageUrl: "https://images.pistonheads.com/nimg/48996/blobid5.jpg",
    images: [
      "https://www.audi.com/content/dam/ci/Models/e-tron-gt/my-2024/audi-e-tron-gt-m.jpg",
      "https://www.audi.com/content/dam/ci/Models/e-tron-gt/my-2024/audi-e-tron-gt-side.jpg",
      "https://www.audi.com/content/dam/ci/Models/e-tron-gt/my-2024/audi-e-tron-gt-interior.jpg"
    ],
    features: ["Fast Charging", "Virtual Cockpit", "Matrix LED", "Bang & Olufsen Audio"],
    transmission: "automatic",
    fuelType: "electric",
    seats: 4,
    doors: 4,
    airConditioning: true,
    available: true,
    rating: 4.8,
    reviewCount: 78,
    location: "Tech Hub",
    mileage: 8000,
    description: "Premium electric GT that combines performance with sustainability."
  },
  {
    id: "6",
    make: "Mercedes",
    model: "S-Class",
    year: 2023,
    category: "luxury",
    pricePerDay: 180,
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_LT2gcv6QJUqeCPWWPwoxS_Zew5t7gJ1sWO4zag3rfNWVXbcmf3KLSTXmkVH7YUeT8Oc&usqp=CAU",
    images: [
      "https://www.mbusa.com/content/dam/mb-nafta/us/myco/my24/s/sedan/class-page/2024-S-SEDAN-AVP-DR.png",
      "https://www.mbusa.com/content/dam/mb-nafta/us/myco/my24/s/sedan/class-page/2024-S-SEDAN-AVP-INTERIOR.png",
      "https://www.mbusa.com/content/dam/mb-nafta/us/myco/my24/s/sedan/class-page/2024-S-SEDAN-AVP-FRONT.png"
    ],
    features: ["Massage Seats", "Premium Audio", "Executive Package", "Night Vision"],
    transmission: "automatic",
    fuelType: "gasoline",
    seats: 5,
    doors: 4,
    airConditioning: true,
    available: false,
    rating: 4.9,
    reviewCount: 198,
    location: "Business District",
    mileage: 12000,
    description: "Ultimate luxury sedan with cutting-edge technology and supreme comfort."
  }
];


export const mockBookings: Booking[] = [
  {
    id: "b1",
    carId: "1",
    userId: "u1",
    startDate: "2024-01-15",
    endDate: "2024-01-20",
    totalPrice: 750,
    status: "confirmed",
    pickupLocation: "Downtown",
    dropoffLocation: "Downtown",
    createdAt: "2024-01-10T10:00:00Z",
    car: mockCars[0]
  },
  {
    id: "b2",
    carId: "3",
    userId: "u1",
    startDate: "2024-02-05",
    endDate: "2024-02-07",
    totalPrice: 120,
    status: "completed",
    pickupLocation: "City Center",
    dropoffLocation: "Airport",
    createdAt: "2024-02-01T14:30:00Z",
    car: mockCars[2]
  }
];