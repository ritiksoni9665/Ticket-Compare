import React, { useState } from 'react';
import { Search, Calendar, Users, MapPin, ArrowRight } from 'lucide-react';
import { SearchParams } from '../types';
import { cities, popularRoutes } from '../data/mockData';

interface SearchFormProps {
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

export default function SearchForm({ onSearch, isLoading }: SearchFormProps) {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    origin: '',
    destination: '',
    departureDate: '',
    passengers: 1,
  });
  
  const [showOriginSuggestions, setShowOriginSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchParams.origin && searchParams.destination && searchParams.departureDate) {
      onSearch(searchParams);
    }
  };

  const handlePopularRoute = (route: string) => {
    const [origin, destination] = route.split(' → ');
    setSearchParams(prev => ({ ...prev, origin, destination }));
  };

  const filteredOriginCities = cities.filter(city => 
    city.toLowerCase().includes(searchParams.origin.toLowerCase())
  ).slice(0, 5);

  const filteredDestinationCities = cities.filter(city => 
    city.toLowerCase().includes(searchParams.destination.toLowerCase())
  ).slice(0, 5);

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8 -mt-8 relative z-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Origin */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" />
              From
            </label>
            <input
              type="text"
              value={searchParams.origin}
              onChange={(e) => {
                setSearchParams(prev => ({ ...prev, origin: e.target.value }));
                setShowOriginSuggestions(true);
              }}
              onFocus={() => setShowOriginSuggestions(true)}
              onBlur={() => setTimeout(() => setShowOriginSuggestions(false), 200)}
              placeholder="Enter city"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              required
            />
            {showOriginSuggestions && searchParams.origin && (
              <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                {filteredOriginCities.map((city, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => {
                      setSearchParams(prev => ({ ...prev, origin: city }));
                      setShowOriginSuggestions(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors"
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Destination */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4 inline mr-1" />
              To
            </label>
            <input
              type="text"
              value={searchParams.destination}
              onChange={(e) => {
                setSearchParams(prev => ({ ...prev, destination: e.target.value }));
                setShowDestinationSuggestions(true);
              }}
              onFocus={() => setShowDestinationSuggestions(true)}
              onBlur={() => setTimeout(() => setShowDestinationSuggestions(false), 200)}
              placeholder="Enter city"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              required
            />
            {showDestinationSuggestions && searchParams.destination && (
              <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                {filteredDestinationCities.map((city, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => {
                      setSearchParams(prev => ({ ...prev, destination: city }));
                      setShowDestinationSuggestions(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-50 transition-colors"
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-1" />
              Departure
            </label>
            <input
              type="date"
              value={searchParams.departureDate}
              onChange={(e) => setSearchParams(prev => ({ ...prev, departureDate: e.target.value }))}
              min={today}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Passengers */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Users className="w-4 h-4 inline mr-1" />
              Passengers
            </label>
            <select
              value={searchParams.passengers}
              onChange={(e) => setSearchParams(prev => ({ ...prev, passengers: parseInt(e.target.value) }))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            >
              {[1, 2, 3, 4, 5, 6].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Popular Routes */}
          <div className="flex-1">
            <p className="text-sm text-gray-600 mb-2">Popular routes:</p>
            <div className="flex flex-wrap gap-2">
              {popularRoutes.slice(0, 3).map((route, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handlePopularRoute(route)}
                  className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full hover:bg-primary-100 hover:text-primary-700 transition-colors"
                >
                  {route}
                </button>
              ))}
            </div>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            disabled={isLoading || !searchParams.origin || !searchParams.destination || !searchParams.departureDate}
            className="px-8 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center space-x-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Searching...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Search Tickets</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}