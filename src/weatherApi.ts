interface GeocodingResponse {
  results?: Array<{ name: string; latitude: number; longitude: number }>;
}

interface ForecastResponse {
  current: { temperature_2m: number; weather_code: number };
}
export type Units = 'metric' | 'imperial';

export interface WeatherData {
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  tempC: number;
  code: number;
  fetchedAt: number;
}

export interface SearchQuery {
  city: string;
  units: Units;
}

export async function fetchCityWeather(
  city: string,
  units: Units,
  signal: AbortSignal,
): Promise<WeatherData> {
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const geoRes = await fetch(geoUrl, { signal });
  if (!geoRes.ok) {
    throw new Error('Failed to fetch location coordinates.');
  }

  const geoData = (await geoRes.json()) as GeocodingResponse;
  const place = geoData.results?.[0];
  if (!place) {
    throw new Error(`City "${city}" not found.`);
  }

  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code`;
  const weatherRes = await fetch(weatherUrl, { signal });
  if (!weatherRes.ok) {
    throw new Error('Failed to fetch weather forecast.');
  }

  const weatherJson = (await weatherRes.json()) as ForecastResponse;
  return {
    name: place.name,
    latitude: place.latitude,
    longitude: place.longitude,
    units,
    tempC: weatherJson.current.temperature_2m,
    code: weatherJson.current.weather_code,
    fetchedAt: Date.now(),
  };
}
