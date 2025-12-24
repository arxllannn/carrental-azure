import { useState, useMemo } from "react";
import { mockCars } from "@/data/mockData";
import { CarFilters } from "@/types/car";
import Layout from "@/components/layout/Layout";
import CarCard from "@/components/cars/CarCard";
import CarFiltersComponent from "@/components/cars/CarFilters";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal } from "lucide-react";

const Cars = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<CarFilters>({});
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'rating' | 'newest'>('price-low');

  const filteredAndSortedCars = useMemo(() => {
    let filtered = mockCars.filter(car => {
      // Search filter
      if (searchQuery) {
        const searchLower = searchQuery.toLowerCase();
        const matchesSearch = 
          car.make.toLowerCase().includes(searchLower) ||
          car.model.toLowerCase().includes(searchLower) ||
          car.category.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Category filter
      if (filters.category && car.category !== filters.category) return false;

      // Price filter
      if (filters.minPrice && car.pricePerDay < filters.minPrice) return false;
      if (filters.maxPrice && car.pricePerDay > filters.maxPrice) return false;

      // Transmission filter
      if (filters.transmission && car.transmission !== filters.transmission) return false;

      // Fuel type filter
      if (filters.fuelType && car.fuelType !== filters.fuelType) return false;

      // Seats filter
      if (filters.seats && car.seats < filters.seats) return false;

      // Location filter
      if (filters.location && !car.location.toLowerCase().includes(filters.location.toLowerCase())) return false;

      // Availability filter
      if (filters.available !== undefined && car.available !== filters.available) return false;

      return true;
    });

    // Sort results
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.pricePerDay - b.pricePerDay);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.pricePerDay - a.pricePerDay);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.year - a.year);
        break;
    }

    return filtered;
  }, [searchQuery, filters, sortBy]);

  const clearFilters = () => {
    setFilters({});
    setSearchQuery("");
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-hero">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gradient mb-4">
              Find Your Perfect Ride
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from our premium fleet of vehicles for your next adventure
            </p>
          </div>

          {/* Search Bar */}
          <div className="glass-card p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by make, model, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 rounded-xl bg-secondary text-secondary-foreground border border-border focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <CarFiltersComponent
                filters={filters}
                onFiltersChange={setFilters}
                onClearFilters={clearFilters}
              />
            </div>

            {/* Cars Grid */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  {filteredAndSortedCars.length} car{filteredAndSortedCars.length !== 1 ? 's' : ''} found
                </p>
              </div>

              {/* Cars Grid */}
              {filteredAndSortedCars.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredAndSortedCars.map(car => (
                    <CarCard key={car.id} car={car} />
                  ))}
                </div>
              ) : (
                <div className="glass-card p-12 text-center">
                  <div className="max-w-md mx-auto">
                    <SlidersHorizontal className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">No cars found</h3>
                    <p className="text-muted-foreground mb-4">
                      Try adjusting your filters or search criteria to find more options.
                    </p>
                    <Button variant="outline" onClick={clearFilters}>
                      Clear All Filters
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Cars;