import { useState, useCallback } from 'react';
import { SearchParams, SearchResult, Ticket } from '../types';
import { mockTickets } from '../data/mockData';

export function useTicketSearch() {
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchTickets = useCallback(async (params: SearchParams) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // In a real app, this would be an API call
      // const response = await fetch('/api/search', { method: 'POST', body: JSON.stringify(params) });
      // const data = await response.json();

      // For demo purposes, we'll use mock data with some variation based on search params
      const shuffledTickets = [...mockTickets]
        .sort(() => Math.random() - 0.5)
        .map(ticket => ({
          ...ticket,
          // Add some price variation based on date proximity
          price: Math.round(ticket.price * (0.8 + Math.random() * 0.4))
        }));

      const result: SearchResult = {
        searchParams: params,
        tickets: shuffledTickets,
        timestamp: new Date().toISOString()
      };

      setSearchResult(result);
    } catch (err) {
      setError('Failed to search tickets. Please try again.');
      console.error('Search error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    searchResult,
    isLoading,
    error,
    searchTickets
  };
}