import React, { useState } from 'react';
import { ArrowUpDown, Grid, List } from 'lucide-react';
import { Ticket } from '../types';
import TicketCard from './TicketCard';
import FilterSidebar from './FilterSidebar';

interface SearchResultsProps {
  tickets: Ticket[];
  isLoading: boolean;
}

type SortOption = 'price-low' | 'price-high' | 'duration-short' | 'duration-long' | 'departure-early' | 'departure-late';

export default function SearchResults({ tickets, isLoading }: SearchResultsProps) {
  const [sortBy, setSortBy] = useState<SortOption>('price-low');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState({
    transportTypes: ['flight', 'train', 'bus'],
    maxPrice: 50000,  // changed from 500 USD to 50,000 INR (adjust as per your data)
    maxDuration: 12
  });

  const parseDuration = (duration: string): number => {
    const hours = duration.match(/(\d+)h/);
    const minutes = duration.match(/(\d+)m/);
    return (hours ? parseInt(hours[1]) : 0) + (minutes ? parseInt(minutes[1]) / 60 : 0);
  };

  const parseTime = (time: string): number => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  // Apply filters
  const filteredTickets = tickets.filter(ticket => {
    if (!filters.transportTypes.includes(ticket.type)) return false;
    if (ticket.price > filters.maxPrice) return false;
    if (parseDuration(ticket.duration) > filters.maxDuration) return false;
    return true;
  });

  // Apply sorting
  const sortedTickets = [...filteredTickets].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'duration-short':
        return parseDuration(a.duration) - parseDuration(b.duration);
      case 'duration-long':
        return parseDuration(b.duration) - parseDuration(a.duration);
      case 'departure-early':
        return parseTime(a.departureTime) - parseTime(b.departureTime);
      case 'departure-late':
        return parseTime(b.departureTime) - parseTime(a.departureTime);
      default:
        return 0;
    }
  });

  const sortOptions = [
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'duration-short', label: 'Duration: Shortest First' },
    { value: 'duration-long', label: 'Duration: Longest First' },
    { value: 'departure-early', label: 'Departure: Earliest First' },
    { value: 'departure-late', label: 'Departure: Latest First' }
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Searching for the best deals...</p>
        </div>
      </div>
    );
  }

  if (!tickets.length) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ArrowUpDown className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to search</h3>
        <p className="text-gray-500">Enter your travel details above to find and compare tickets</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Filters Sidebar */}
      <div className="lg:w-64 order-2 lg:order-1">
        <FilterSidebar filters={filters} onFiltersChange={setFilters} />
      </div>

      {/* Results */}
      <div className="flex-1 order-1 lg:order-2">
        {/* Results Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {filteredTickets.length} tickets found
            </h2>
            <p className="text-sm text-gray-600">
              Showing results sorted by {sortOptions.find(opt => opt.value === sortBy)?.label.toLowerCase()}
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none pr-8"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ArrowUpDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>

            {/* View Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'list' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Grid/List */}
        {filteredTickets.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tickets match your filters</h3>
            <p className="text-gray-500">Try adjusting your price range or transport types</p>
          </div>
        ) : (
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6' 
              : 'space-y-4'
          } animate-fade-in`}>
            {sortedTickets.map(ticket => (
              <div key={ticket.id} className="animate-slide-up">
                <TicketCard ticket={ticket} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
