import React from 'react';
import { Filter, Plane, Train, Bus, Clock } from 'lucide-react';

interface FilterSidebarProps {
  filters: {
    transportTypes: string[];
    maxPrice: number;
    maxDuration: number;
  };
  onFiltersChange: (filters: any) => void;
}

export default function FilterSidebar({ filters, onFiltersChange }: FilterSidebarProps) {
  const transportOptions = [
    { value: 'flight', label: 'Flights', icon: Plane, color: 'text-blue-600' },
    { value: 'train', label: 'Trains', icon: Train, color: 'text-green-600' },
    { value: 'bus', label: 'Buses', icon: Bus, color: 'text-orange-600' }
  ];

  const handleTransportToggle = (type: string) => {
    const newTypes = filters.transportTypes.includes(type)
      ? filters.transportTypes.filter(t => t !== type)
      : [...filters.transportTypes, type];
    
    onFiltersChange({ ...filters, transportTypes: newTypes });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 h-fit sticky top-6">
      <div className="flex items-center space-x-2 mb-6">
        <Filter className="w-5 h-5 text-gray-600" />
        <h3 className="font-semibold text-gray-900">Filters</h3>
      </div>

      {/* Transport Type */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-3">Transport Type</h4>
        <div className="space-y-3">
          {transportOptions.map((option) => {
            const Icon = option.icon;
            return (
              <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.transportTypes.includes(option.value)}
                  onChange={() => handleTransportToggle(option.value)}
                  className="w-4 h-4 text-primary-600 bg-gray-100 border-gray-300 rounded focus:ring-primary-500"
                />
                <Icon className={`w-4 h-4 ${option.color}`} />
                <span className="text-sm text-gray-700">{option.label}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-gray-600 text-sm">₹</span>
          <h4 className="font-medium text-gray-700">Max Price</h4>
        </div>
        <input
          type="range"
          min="0"
          max="50000"
          step="1000"
          value={filters.maxPrice}
          onChange={(e) => onFiltersChange({ ...filters, maxPrice: parseInt(e.target.value) })}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>₹0</span>
          <span>₹{filters.maxPrice.toLocaleString('en-IN')}</span>
          <span>₹50,000+</span>
        </div>
      </div>

      {/* Duration */}
      <div>
        <div className="flex items-center space-x-2 mb-3">
          <Clock className="w-4 h-4 text-gray-600" />
          <h4 className="font-medium text-gray-700">Max Duration</h4>
        </div>
        <input
          type="range"
          min="0"
          max="12"
          step="1"
          value={filters.maxDuration}
          onChange={(e) => onFiltersChange({ ...filters, maxDuration: parseInt(e.target.value) })}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0h</span>
          <span>{filters.maxDuration}h</span>
          <span>12h+</span>
        </div>
      </div>
    </div>
  );
}
