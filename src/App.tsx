/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import { useEffect, useReducer, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CrashTestButton } from './components/CrashTestButton';
import { SavedLocations } from './components/SavedLocations';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { useLocalStorage } from './hooks/useLocalStorage';
import { locationsReducer, type SavedLocation } from './reducers/locationsReducer';
import { fetchCityWeather } from './weatherApi';
import type { SearchQuery, WeatherData } from './weatherApi';

function MainApp() {
  const [submittedQuery, setSubmittedQuery] = useState<SearchQuery | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [savedInStorage, setSavedInStorage] = useLocalStorage<SavedLocation[]>(
    'my_weather_cities',
    [],
  );
  const [locations, dispatch] = useReducer(locationsReducer, savedInStorage);

  useEffect(() => {
    setSavedInStorage(locations);
  }, [locations, setSavedInStorage]);

  useEffect(() => {
    if (!submittedQuery) return;
    const controller = new AbortController();
    const query = submittedQuery;

    async function load() {
      setIsLoading(true);
      setWeatherData(null);
      setError(null);
      try {
        const data = await fetchCityWeather(query.city, query.units, controller.signal);
        setWeatherData(data);
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : 'Something went wrong');
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void load();
    return () => controller.abort();
  }, [submittedQuery]);
  const cityToRefresh = locations.find((item) => item.status === 'loading');

  useEffect(() => {
    if (!cityToRefresh) return;
    const controller = new AbortController();
    const current = cityToRefresh;

    async function refetchWeather() {
      try {
        const fresh = await fetchCityWeather(current.name, current.units, controller.signal);
        dispatch({
          type: 'REFETCH_SUCCESS',
          id: current.id,
          weather: { tempC: fresh.tempC, code: fresh.code, fetchedAt: fresh.fetchedAt },
        });
      } catch (e) {
        if (controller.signal.aborted) return;
        dispatch({
          type: 'REFETCH_ERROR',
          id: current.id,
          error: e instanceof Error ? e.message : 'Could not refresh',
        });
      }
    }

    void refetchWeather();
    return () => controller.abort();
  }, [cityToRefresh]);

  function addCurrentCity() {
    if (!weatherData) return;
    const cityId = `${weatherData.name.toLowerCase()}-${weatherData.units}`;
    dispatch({
      type: 'ADD',
      payload: {
        id: cityId,
        name: weatherData.name,
        latitude: weatherData.latitude,
        longitude: weatherData.longitude,
        units: weatherData.units,
        weather: {
          tempC: weatherData.tempC,
          code: weatherData.code,
          fetchedAt: weatherData.fetchedAt,
        },
        status: 'success',
      },
    });
  }

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar
        isLoading={isLoading}
        onSearch={(city, units) => setSubmittedQuery({ city, units })}
      />
      {isLoading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
      {weatherData && (
        <div>
          <WeatherCard weatherData={weatherData} />
          <button type="button" onClick={addCurrentCity}>
            Save city
          </button>
        </div>
      )}

      <hr />

      <SavedLocations
        locations={locations}
        onRemove={(id) => dispatch({ type: 'REMOVE', id })}
        onRefetch={(id) => dispatch({ type: 'REFETCH_START', id })}
      />

      <div style={{ marginTop: '24px' }}>
        <CrashTestButton />
      </div>
    </main>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <MainApp />
    </ErrorBoundary>
  );
}
