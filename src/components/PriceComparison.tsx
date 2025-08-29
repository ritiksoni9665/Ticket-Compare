import React from 'react';
import { Ticket } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface PriceComparisonProps {
  tickets: Ticket[];
}

export default function PriceComparison({ tickets }: PriceComparisonProps) {
  if (!tickets.length) return null;

  const groupedByType = tickets.reduce((acc, ticket) => {
    if (!acc[ticket.type]) acc[ticket.type] = [];
    acc[ticket.type].push(ticket);
    return acc;
  }, {} as Record<string, Ticket[]>);

  const averagePrices = Object.entries(groupedByType).map(([type, typeTickets]) => ({
    type,
    avgPrice: Math.round(typeTickets.reduce((sum, ticket) => sum + ticket.price, 0) / typeTickets.length),
    minPrice: Math.min(...typeTickets.map(t => t.price)),
    maxPrice: Math.max(...typeTickets.map(t => t.price)),
    count: typeTickets.length
  }));

  const typeLabels = {
    flight: 'Flights',
    train: 'Trains',
    bus: 'Buses'
  };

  const typeColors = {
    flight: 'bg-blue-500',
    train: 'bg-green-500',
    bus: 'bg-orange-500'
  };

  const overallMin = Math.min(...tickets.map(t => t.price));
  const overallMax = Math.max(...tickets.map(t => t.price));

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Price Comparison Overview</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {averagePrices.map(({ type, avgPrice, minPrice, maxPrice, count }) => (
          <div key={type} className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">{typeLabels[type as keyof typeof typeLabels]}</h4>
              <span className="text-sm text-gray-500">{count} options</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Average</span>
                <span className="font-semibold text-gray-900">Rs {avgPrice}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Range</span>
                <span className="text-sm text-gray-700">Rs {minPrice} - Rs {maxPrice}</span>
              </div>
              
              <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`absolute left-0 top-0 h-full ${typeColors[type as keyof typeof typeColors]} rounded-full`}
                  style={{ 
                    width: `${((avgPrice - overallMin) / (overallMax - overallMin)) * 100}%`,
                    minWidth: '10%'
                  }}
                />
              </div>
            </div>
            
            <div className="mt-3 flex items-center space-x-2">
              {avgPrice === Math.min(...averagePrices.map(a => a.avgPrice)) ? (
                <>
                  <TrendingDown className="w-4 h-4 text-green-600" />
                  <span className="text-xs text-green-600 font-medium">Best Value</span>
                </>
              ) : avgPrice === Math.max(...averagePrices.map(a => a.avgPrice)) ? (
                <>
                  <TrendingUp className="w-4 h-4 text-red-600" />
                  <span className="text-xs text-red-600 font-medium">Most Expensive</span>
                </>
              ) : (
                <>
                  <Minus className="w-4 h-4 text-gray-500" />
                  <span className="text-xs text-gray-500 font-medium">Mid-Range</span>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
