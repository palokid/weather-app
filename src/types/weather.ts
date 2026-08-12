export type WeatherCondition =
  | "Clear"
  | "Clouds"
  | "Overcast"
  | "Showers"
  | "Rain"
  | "Storm"
  | "Snow"
  | "Mist";

export type TemperatureUnit = "F" | "C";

export interface WindInfo {
  speed: number;
  unit: "km/h" | "mph";
  direction: "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";
}

export interface TemperatureRange {
  current: number;
  high: number;
  low: number;
  unit: TemperatureUnit;
}

export interface WeatherData {
  id: string;
  location: {
    city: string;
    country: string;
  };
  time: string;
  status: WeatherCondition;
  temperature: TemperatureRange;
  wind: WindInfo;
}
