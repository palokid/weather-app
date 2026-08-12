import type { WeatherData } from "../types/weather";

export default function getLowestTemp(dataList: WeatherData[]): number {
  let min = dataList[0].temperature.low;
  for (const data of dataList) {
    if (data.temperature.low < min) min = data.temperature.low;
  }

  return min;
}
