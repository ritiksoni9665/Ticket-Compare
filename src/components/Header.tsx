import React from 'react';
import { Plane, Train, Bus } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <Plane className="w-6 h-6 text-primary-600" />
              <Train className="w-6 h-6 text-secondary-600" />
              <Bus className="w-6 h-6 text-accent-600" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">TicketCompare</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
              Home
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
              About
            </a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">
              Support
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}