import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchForm from './components/SearchForm';
import SearchResults from './components/SearchResults';
import PriceComparison from './components/PriceComparison';
import { useTicketSearch } from './hooks/useTicketSearch';

function App() {
  const { searchResult, isLoading, error, searchTickets } = useTicketSearch();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <SearchForm onSearch={searchTickets} isLoading={isLoading} />
        
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 animate-fade-in">
            <p className="text-red-800">{error}</p>
          </div>
        )}
        
        {searchResult && (
          <div className="mt-12 animate-slide-up">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {searchResult.searchParams.origin} → {searchResult.searchParams.destination}
              </h2>
              <p className="text-gray-600">
                {new Date(searchResult.searchParams.departureDate).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })} • {searchResult.searchParams.passengers} {searchResult.searchParams.passengers === 1 ? 'passenger' : 'passengers'}
              </p>
            </div>
            
            <PriceComparison tickets={searchResult.tickets} />
            <SearchResults tickets={searchResult.tickets} isLoading={isLoading} />
          </div>
        )}
        
        {!searchResult && !isLoading && (
          <SearchResults tickets={[]} isLoading={isLoading} />
        )}
      </main>

      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <h3 className="text-lg font-semibold mb-4">TicketCompare</h3>
              <p className="text-gray-300 max-w-md">
                Your one-stop solution for comparing transportation tickets. 
                Find the best deals on flights, trains, and buses worldwide.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Support</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Company</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 TicketCompare. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;