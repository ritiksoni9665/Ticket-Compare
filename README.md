# TicketCompare - Transportation Price Comparison Tool

A modern React application that allows users to search and compare ticket prices across different transportation modes (flights, trains, buses).

## Features

- **Route Search**: Enter origin, destination, date, and passenger count
- **Price Comparison**: Compare prices across flights, trains, and buses
- **Advanced Filtering**: Filter by transport type, price range, and duration
- **Multiple Sort Options**: Sort by price, duration, or departure time
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Modern UI**: Clean interface with smooth animations and hover effects

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Fonts**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ticket-compare
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## API Integration

The application is built with a clean architecture that makes it easy to integrate with real APIs:

### Current Implementation
- Uses mock data for demonstration
- Simulates API calls with loading states
- Implements proper error handling

### API Integration Guide

To integrate with real APIs (Skyscanner, RapidAPI, etc.):

1. **Update the `useTicketSearch` hook** in `src/hooks/useTicketSearch.ts`:
   ```typescript
   const searchTickets = async (params: SearchParams) => {
     const response = await fetch('/api/search', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(params)
     });
     const data = await response.json();
     // Process and set results
   };
   ```

2. **Add environment variables** for API keys:
   ```bash
   VITE_SKYSCANNER_API_KEY=your_api_key
   VITE_RAPIDAPI_KEY=your_api_key
   ```

3. **Create API service functions** in `src/services/`:
   - `flightService.ts` for flight data
   - `trainService.ts` for train data
   - `busService.ts` for bus data

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── SearchForm.tsx  # Search form with autocomplete
│   ├── SearchResults.tsx # Results display and sorting
│   ├── TicketCard.tsx  # Individual ticket card
│   ├── FilterSidebar.tsx # Filtering controls
│   └── PriceComparison.tsx # Price analysis
├── hooks/              # Custom React hooks
│   └── useTicketSearch.ts # Search logic and state
├── types/              # TypeScript type definitions
│   └── index.ts
├── data/               # Mock data and constants
│   └── mockData.ts
└── services/           # API service functions (for future integration)
```

## Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Deployment

The application can be deployed to:
- **Netlify**: Connect your Git repository for automatic deployments
- **Vercel**: Import project for seamless deployment
- **GitHub Pages**: Build and deploy static files

### Environment Variables for Production

Set the following environment variables in your hosting platform:
- `VITE_API_BASE_URL`: Base URL for your API
- `VITE_SKYSCANNER_API_KEY`: Skyscanner API key
- `VITE_RAPIDAPI_KEY`: RapidAPI key

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License.