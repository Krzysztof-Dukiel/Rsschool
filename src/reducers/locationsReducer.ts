import type { Units } from '../weatherApi';

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export type LocationsAction =
  | { type: 'ADD'; payload: SavedLocation }
  | { type: 'REMOVE'; id: string }
  | { type: 'REFETCH_START'; id: string }
  | {
      type: 'REFETCH_SUCCESS';
      id: string;
      weather: { tempC: number; code: number; fetchedAt: number };
    }
  | { type: 'REFETCH_ERROR'; id: string; error: string };

export function locationsReducer(state: SavedLocation[], action: LocationsAction): SavedLocation[] {
  switch (action.type) {
    case 'ADD': {
      const alreadySaved = state.find((item) => item.id === action.payload.id);
      if (alreadySaved) {
        return state.map((item) => (item.id === action.payload.id ? action.payload : item));
      }
      return [...state, action.payload];
    }
    case 'REMOVE':
      return state.filter((item) => item.id !== action.id);
    case 'REFETCH_START':
      return state.map((item) =>
        item.id === action.id ? { ...item, status: 'loading', error: undefined } : item,
      );
    case 'REFETCH_SUCCESS':
      return state.map((item) =>
        item.id === action.id
          ? { ...item, status: 'success', weather: action.weather, error: undefined }
          : item,
      );
    case 'REFETCH_ERROR':
      return state.map((item) =>
        item.id === action.id ? { ...item, status: 'error', error: action.error } : item,
      );
  }
}
