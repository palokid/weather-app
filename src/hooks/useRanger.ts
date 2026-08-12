import getHighestTemp from "../functions/getHighestTemp";
import getLowestTemp from "../functions/getLowestTemp";
import type { WeatherData } from "../types/weather";

export default function useRanger(
  weather: WeatherData,
  dataList: WeatherData[],
): () => string {
  const max = getHighestTemp(dataList);
  const min = getLowestTemp(dataList);
  const range = max - min || 1;

  function getLineWidth(): string {
    const delta = Math.round(
      weather.temperature.high - weather.temperature.low,
    );
    const percentage = (delta / range) * 100;

    return `${percentage}%`;
  }

  return getLineWidth;
}
