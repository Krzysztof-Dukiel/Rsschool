import type { SavedLocation } from '../reducers/locationsReducer';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefetch: (id: string) => void;
}

export function SavedLocations({ locations, onRemove, onRefetch }: SavedLocationsProps) {
  if (locations.length === 0) {
    return <p>No saved cities yet.</p>;
  }

  return (
    <section>
      <h2>Saved cities</h2>
      <ul>
        {locations.map((item) => {
          let tempLabel = 'No weather data';
          if (item.weather) {
            tempLabel =
              item.units === 'metric'
                ? `${item.weather.tempC}°C`
                : `${((item.weather.tempC * 9) / 5 + 32).toFixed(1)}°F`;
          }

          return (
            <li key={item.id} style={{ marginBottom: '8px' }}>
              <span>
                <strong>{item.name}</strong> [{item.units}]: {tempLabel}
              </span>
              {item.status === 'loading' && <span> — updating...</span>}
              {item.status === 'error' && (
                <span role="alert" style={{ color: 'red' }}>
                  {' '}
                  ({item.error})
                </span>
              )}{' '}
              <button
                type="button"
                disabled={item.status === 'loading'}
                onClick={() => onRefetch(item.id)}
              >
                Refresh
              </button>{' '}
              <button type="button" onClick={() => onRemove(item.id)}>
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
