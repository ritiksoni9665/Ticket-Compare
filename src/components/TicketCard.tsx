import React, { useEffect, useState } from 'react';
import { Clock, MapPin, Wifi, Utensils, Zap, Monitor, Car } from 'lucide-react';
import { Ticket } from '../types';

interface TicketCardProps {
  ticket: Ticket;
}

const typeIcons = {
  flight: '✈️',
  train: '🚆',
  bus: '🚌'
};

const typeColors = {
  flight: 'bg-blue-50 text-blue-700 border-blue-200',
  train: 'bg-green-50 text-green-700 border-green-200',
  bus: 'bg-orange-50 text-orange-700 border-orange-200'
};

const amenityIcons: { [key: string]: React.ReactNode } = {
  'WiFi': <Wifi className="w-4 h-4" />,
  'Meal': <Utensils className="w-4 h-4" />,
  'Entertainment': <Monitor className="w-4 h-4" />,
  'Power Outlets': <Zap className="w-4 h-4" />,
  'Food Car': <Utensils className="w-4 h-4" />,
  'Reclining Seats': <Car className="w-4 h-4" />,
  'AC': <span className="text-sm">❄️</span>,
  'Snacks': <Utensils className="w-4 h-4" />
};

export default function TicketCard({ ticket }: TicketCardProps) {
  const [usdToInr, setUsdToInr] = useState<number | null>(null);

  useEffect(() => {
    fetch('https://api.exchangerate-api.com/v4/latest/USD')
      .then(res => res.json())
      .then(data => {
        if (data?.rates?.INR) {
          setUsdToInr(data.rates.INR);
        } else {
          setUsdToInr(83); // fallback rate
        }
      })
      .catch(() => {
        setUsdToInr(83); // fallback rate
      });
  }, []);

  if (usdToInr === null) return <div>Loading price...</div>;

  const priceInInr = Math.round(ticket.price * usdToInr);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
            {ticket.logo ? (
              <img src={ticket.logo} alt={ticket.provider} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-lg font-bold">
                {ticket.provider.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{ticket.provider}</h3>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${typeColors[ticket.type]}`}>
              {typeIcons[ticket.type]} {ticket.type.charAt(0).toUpperCase() + ticket.type.slice(1)}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900">₹{priceInInr}</div>
          <div className="text-sm text-gray-500">per person</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2 text-gray-600">
          <Clock className="w-4 h-4" />
          <span className="text-sm">{ticket.duration}</span>
        </div>
        {ticket.stops !== undefined && (
          <div className="flex items-center space-x-2 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{ticket.stops === 0 ? 'Direct' : `${ticket.stops} stop${ticket.stops > 1 ? 's' : ''}`}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mb-4 py-3 px-4 bg-gray-50 rounded-lg">
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-900">{ticket.departureTime}</div>
          <div className="text-xs text-gray-500">Departure</div>
        </div>
        <div className="flex-1 mx-4">
          <div className="h-0.5 bg-gray-300 relative">
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-gray-400 rounded-full"></div>
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-gray-400 rounded-full"></div>
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-semibold text-gray-900">{ticket.arrivalTime}</div>
          <div className="text-xs text-gray-500">Arrival</div>
        </div>
      </div>

      {ticket.amenities.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Amenities:</p>
          <div className="flex flex-wrap gap-2">
            {ticket.amenities.map((amenity, index) => (
              <div key={index} className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-md">
                {amenityIcons[amenity] || <span className="w-4 h-4">•</span>}
                <span className="text-xs text-gray-600">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <button className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
        Book Now
      </button>
    </div>
  );
}
