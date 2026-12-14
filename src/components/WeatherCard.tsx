import type { WeatherData } from '../weatherApi.ts';

interface WeatherCardProps {
  weatherData: WeatherData;
}

export function WeatherCard({ weatherData }: WeatherCardProps) {
  const formattedTemp =
    weatherData.units === 'metric'
      ? `${weatherData.tempC} °C`
      : `${((weatherData.tempC * 9) / 5 + 32).toFixed(1)} °F`;

  return (
    <section>
      <h2>{weatherData.name}</h2>
      <p>{formattedTemp}</p>
      <p>
        Lat: {weatherData.latitude} Lon: {weatherData.longitude}
      </p>
    </section>
  );
}
