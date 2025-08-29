import React from 'react';
import { TrendingDown, Globe, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <div className="bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Find the Best
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent block">
              Travel Deals
            </span>
          </h1>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Compare prices across flights, trains, and buses to get the best value for your journey. 
            Save time and money with our comprehensive search.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-12">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                <TrendingDown className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold">Best Prices</h3>
                <p className="text-primary-200 text-sm">Compare all options</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-secondary-500 rounded-full flex items-center justify-center">
                <Globe className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold">Global Coverage</h3>
                <p className="text-primary-200 text-sm">Worldwide destinations</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold">Secure Booking</h3>
                <p className="text-primary-200 text-sm">Safe & protected</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}