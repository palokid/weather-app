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
}

export interface TemperatureRange {
  current: number;
  feels_like: number;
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

export interface Weather {
  currentWeatherData: WeatherData;
  hourlyForecastData: WeatherData[];
  dailyForecastData: WeatherData[];
  citiesForecastData: WeatherData[];
}

export type WeatherDataResponse = {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    sea_level: number;
    grnd_level: number;
    humidity: number;
    temp_kf: number;
    dew_point: number;
  };
  weather: Array<{
    id: number;
    main: string;
    description: string;
    icon: string;
  }>;
  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust?: number;
  };
  visibility: number;
  pop: number; // Probability of precipitation
  rain?: {
    "3h": number;
  };
  snow?: {
    "3h": number;
  };
  sys: {
    pod: string; // Part of the day (e.g., "n" or "d")
  };
  dt_txt: string;
};
export interface ForecastResponse {
  cod: string;
  message: number;
  cnt: number;
  list: Array<WeatherDataResponse>;
  city: {
    id: number;
    name: string;
    coord: {
      lat: number;
      lon: number;
    };
    country: string;
    population: number;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}
