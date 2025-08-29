export interface SearchParams {
    origin: string;
    destination: string;
    departureDate: string;
    passengers: number;
  }
  
  export interface Ticket {
    id: string;
    type: 'flight' | 'train' | 'bus';
    provider: string;
    price: number;
    currency: string;
    duration: string;
    departureTime: string;
    arrivalTime: string;
    stops?: number;
    amenities: string[];
    logo?: string;
  }
  
  export interface SearchResult {
    searchParams: SearchParams;
    tickets: Ticket[];
    timestamp: string;
  }