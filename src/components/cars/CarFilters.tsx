import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CarFilters } from "@/types/car";
import { Filter, X } from "lucide-react";

interface CarFiltersProps {
  filters: CarFilters;
  onFiltersChange: (filters: CarFilters) => void;
  onClearFilters: () => void;
}

const CarFiltersComponent = ({ filters, onFiltersChange, onClearFilters }: CarFiltersProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([filters.minPrice || 0, filters.maxPrice || 500]);

  const categories = [
    { value: 'economy', label: 'Economy' },
    { value: 'luxury', label: 'Luxury' },
    { value: 'suv', label: 'SUV' },
    { value: 'sports', label: 'Sports' },
    { value: 'electric', label: 'Electric' }
  ];

  const transmissions = [
    { value: 'automatic', label: 'Automatic' },
    { value: 'manual', label: 'Manual' }
  ];

  const fuelTypes = [
    { value: 'gasoline', label: 'Gasoline' },
    { value: 'electric', label: 'Electric' },
    { value: 'hybrid', label: 'Hybrid' }
  ];

  const seats = [2, 4, 5, 7];

  const updateFilter = (key: keyof CarFilters, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const handlePriceChange = (value: number[]) => {
    setPriceRange(value);
    onFiltersChange({ 
      ...filters, 
      minPrice: value[0], 
      maxPrice: value[1] 
    });
  };

  const activeFiltersCount = Object.values(filters).filter(value => 
    value !== undefined && value !== null && value !== ''
  ).length;

  return (
    <div className="space-y-4">
      {/* Filter Toggle Button (Mobile) */}
      <div className="md:hidden">
        <Button 
          variant="outline" 
          onClick={() => setIsOpen(!isOpen)}
          className="w-full justify-between"
        >
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="ml-2">
                {activeFiltersCount}
              </Badge>
            )}
          </div>
        </Button>
      </div>

      {/* Filters Panel */}
      <Card className={`glass-card ${isOpen ? 'block' : 'hidden md:block'}`}>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Filters</CardTitle>
            {activeFiltersCount > 0 && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onClearFilters}
                className="text-xs"
              >
                <X className="h-3 w-3 mr-1" />
                Clear All
              </Button>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Category */}
          <div className="space-y-2">
            <Label>Category</Label>
            <Select 
              value={filters.category || 'all'} 
              onValueChange={(value) => updateFilter('category', value === 'all' ? undefined : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="All categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Price Range */}
          <div className="space-y-3">
            <Label>Price per day</Label>
            <div className="px-2">
              <Slider
                value={priceRange}
                onValueChange={handlePriceChange}
                max={500}
                min={0}
                step={10}
                className="w-full"
              />
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>

          {/* Transmission */}
          <div className="space-y-2">
            <Label>Transmission</Label>
            <Select 
              value={filters.transmission || 'any'} 
              onValueChange={(value) => updateFilter('transmission', value === 'any' ? undefined : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any transmission" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any transmission</SelectItem>
                {transmissions.map(transmission => (
                  <SelectItem key={transmission.value} value={transmission.value}>
                    {transmission.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Fuel Type */}
          <div className="space-y-2">
            <Label>Fuel Type</Label>
            <Select 
              value={filters.fuelType || 'any'} 
              onValueChange={(value) => updateFilter('fuelType', value === 'any' ? undefined : value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any fuel type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any fuel type</SelectItem>
                {fuelTypes.map(fuelType => (
                  <SelectItem key={fuelType.value} value={fuelType.value}>
                    {fuelType.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Seats */}
          <div className="space-y-2">
            <Label>Minimum Seats</Label>
            <Select 
              value={filters.seats?.toString() || 'any'} 
              onValueChange={(value) => updateFilter('seats', value === 'any' ? undefined : parseInt(value))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Any number of seats" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any number of seats</SelectItem>
                {seats.map(seatCount => (
                  <SelectItem key={seatCount} value={seatCount.toString()}>
                    {seatCount}+ seats
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label>Location</Label>
            <Input
              placeholder="Enter location"
              value={filters.location || ''}
              onChange={(e) => updateFilter('location', e.target.value || undefined)}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CarFiltersComponent;