import { useState, type FormEvent } from 'react';
import Button from './Button';

export interface PropertySearchFilters {
  lookingFor: string;
  price: string;
  location: string;
  propertyType: string;
}

interface PropertySearchBarProps {
  onSearch?: (filters: PropertySearchFilters) => void;
}

function PropertySearchBar({ onSearch }: PropertySearchBarProps) {
  const [filters, setFilters] = useState<PropertySearchFilters>({
    lookingFor: '',
    price: '',
    location: '',
    propertyType: '',
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch?.(filters);
  };

  return (
    <form
      id="propertySearchBar"
      onSubmit={handleSubmit}
      className="bg-white text-dark rounded-3 shadow p-3 p-lg-4"
    >
      <div className="row g-3 align-items-end">
        <div className="col-12 col-sm-6 col-md">
          <label htmlFor="searchLookingFor" className="form-label fw-semibold small mb-1">
            Looking For
          </label>
          <div className="input-group input-group-sm align-items-center">
            <span className="input-group-text bg-transparent border-0 ps-0 text-secondary">
              <i className="bi bi-search"></i>
            </span>
            <input
              id="searchLookingFor"
              type="text"
              className="form-control border-0 shadow-none bg-transparent ps-1"
              placeholder="Enter Property Type"
              value={filters.lookingFor}
              onChange={(e) => setFilters({ ...filters, lookingFor: e.target.value })}
            />
          </div>
        </div>

        <div className="col-12 col-sm-6 col-md">
          <label htmlFor="searchPrice" className="form-label fw-semibold small mb-1">
            Price
          </label>
          <div className="input-group input-group-sm align-items-center">
            <span className="input-group-text bg-transparent border-0 ps-0 text-secondary">
              <i className="bi bi-currency-euro"></i>
            </span>
            <input
              id="searchPrice"
              type="text"
              className="form-control border-0 shadow-none bg-transparent ps-1"
              placeholder="10,000,000"
              value={filters.price}
              onChange={(e) => setFilters({ ...filters, price: e.target.value })}
            />
          </div>
        </div>

        <div className="col-12 col-sm-6 col-md">
          <label htmlFor="searchLocation" className="form-label fw-semibold small mb-1">
            Location
          </label>
          <div className="input-group input-group-sm align-items-center">
            <span className="input-group-text bg-transparent border-0 ps-0 text-secondary">
              <i className="bi bi-geo-alt"></i>
            </span>
            <input
              id="searchLocation"
              type="text"
              className="form-control border-0 shadow-none bg-transparent ps-1"
              placeholder="1 Person"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            />
          </div>
        </div>

        <div className="col-12 col-sm-6 col-md">
          <label htmlFor="searchPropertyType" className="form-label fw-semibold small mb-1">
            Property Type
          </label>
          <div className="input-group input-group-sm align-items-center">
            <span className="input-group-text bg-transparent border-0 ps-0 text-secondary">
              <i className="bi bi-house"></i>
            </span>
            <input
              id="searchPropertyType"
              type="text"
              className="form-control border-0 shadow-none bg-transparent ps-1"
              placeholder="house, apartment..."
              value={filters.propertyType}
              onChange={(e) => setFilters({ ...filters, propertyType: e.target.value })}
            />
          </div>
        </div>

        <div className="col-12 col-md-auto">
          <Button type="submit" className="btn btn-warning w-100">
            Search Property
          </Button>
        </div>
      </div>
    </form>
  );
}

export default PropertySearchBar;