import type { WeatherData } from "../types/weather";

export default function getHighestTemp(dataList: WeatherData[]): number {
  let max = dataList[0].temperature.high;
  for (const data of dataList) {
    if (data.temperature.high > max) max = data.temperature.high;
  }

  return max;
}
