import { createContext, useContext, useState, ReactNode } from 'react';

export interface SearchLocation {
  city: string;
  country: string;
  lat: number;
  lon: number;
  temperature: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  description: string;
  severity: string;
}

interface SearchContextValue {
  selectedLocation: SearchLocation | null;
  setSelectedLocation: (location: SearchLocation | null) => void;
  lastSearchQuery: string;
  setLastSearchQuery: (query: string) => void;
}

const SearchContext = createContext<SearchContextValue | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [selectedLocation, setSelectedLocation] = useState<SearchLocation | null>(null);
  const [lastSearchQuery, setLastSearchQuery] = useState('');

  return (
    <SearchContext.Provider value={{ selectedLocation, setSelectedLocation, lastSearchQuery, setLastSearchQuery }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within SearchProvider');
  }
  return context;
}
