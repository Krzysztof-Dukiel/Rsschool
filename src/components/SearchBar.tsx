import { useState } from 'react';
import type { Units } from '../weatherApi';

interface SearchBarProps {
  isLoading: boolean;
  onSearch: (city: string, units: Units) => void;
}

export function SearchBar({ isLoading, onSearch }: SearchBarProps) {
  const [searchCity, setSearchCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const trimmed = searchCity.trim();
        if (trimmed) {
          onSearch(trimmed, units);
        }
      }}
    >
      <input
        type="text"
        placeholder="Search city"
        value={searchCity}
        onChange={(e) => setSearchCity(e.target.value)}
      />
      <select
        id="units"
        value={units}
        onChange={(e) => setUnits(e.target.value === 'imperial' ? 'imperial' : 'metric')}
      >
        <option value="metric">Metric °C</option>
        <option value="imperial">Imperial °F</option>
      </select>
      <button type="submit" disabled={isLoading}>
        Search Weather
      </button>
    </form>
  );
}
