import type { WeatherSnapshot } from "@/types/domain";

export function getWeatherSnapshot(): WeatherSnapshot {
  return {
    id: "weather-current",
    timestamp: new Date().toISOString(),
    source: "simulated",
    tempCelsius: 29,
    condition: "clear",
    windKph: 18,
    advisory: null,
  };
}
