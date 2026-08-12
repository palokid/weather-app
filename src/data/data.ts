import { type WeatherCondition, type WeatherData } from "../types/weather";
import { type IconType } from "react-icons";
import {
  WiDaySunny,
  WiCloud,
  WiCloudy,
  WiShowers,
  WiRain,
  WiThunderstorm,
  WiSnow,
  WiFog,
} from "react-icons/wi";

export const currentWeatherData: WeatherData = {
  id: "alg-001",
  location: {
    city: "Algiers",
    country: "Algeria",
  },
  time: "2026-08-10T20:28:00Z",
  status: "Rain",
  temperature: {
    current: 28,
    high: 32,
    low: 21,
    unit: "C",
  },
  wind: {
    speed: 14,
    unit: "km/h",
    direction: "NW",
  },
};

export const citiesForecastData: WeatherData[] = [
  currentWeatherData,
  {
    id: "tok-002",
    location: {
      city: "Tokyo",
      country: "Japan",
    },
    time: "2026-08-11T04:28:00Z",
    status: "Rain",
    temperature: {
      current: 22,
      high: 25,
      low: 19,
      unit: "C",
    },
    wind: {
      speed: 22,
      unit: "km/h",
      direction: "SE",
    },
  },
  {
    id: "nyc-003",
    location: {
      city: "New York",
      country: "USA",
    },
    time: "2026-08-10T15:28:00Z",
    status: "Snow",
    temperature: {
      current: 82,
      high: 88,
      low: 71,
      unit: "F",
    },
    wind: {
      speed: 8,
      unit: "mph",
      direction: "E",
    },
  },
];

export const hourlyForecastData: WeatherData[] = [
  {
    id: "touggourt_1786359600",
    location: {
      city: "Touggourt",
      country: "Algeria",
    },
    time: "2026-08-10T12:00:00Z",
    status: "Storm",
    temperature: {
      current: 43.9,
      high: 44.2,
      low: 43.9,
      unit: "C",
    },
    wind: {
      speed: 17.6,
      unit: "km/h",
      direction: "E",
    },
  },
  {
    id: "touggourt_1786370400",
    location: {
      city: "Touggourt",
      country: "Algeria",
    },
    time: "2026-08-10T15:00:00Z",
    status: "Clear",
    temperature: {
      current: 45.1,
      high: 45.1,
      low: 43.5,
      unit: "C",
    },
    wind: {
      speed: 19.5,
      unit: "km/h",
      direction: "SE",
    },
  },
  {
    id: "touggourt_1786381200",
    location: {
      city: "Touggourt",
      country: "Algeria",
    },
    time: "2026-08-10T18:00:00Z",
    status: "Mist",
    temperature: {
      current: 42.3,
      high: 42.3,
      low: 42.3,
      unit: "C",
    },
    wind: {
      speed: 22.0,
      unit: "km/h",
      direction: "SE",
    },
  },
  {
    id: "touggourt_1786392000",
    location: {
      city: "Touggourt",
      country: "Algeria",
    },
    time: "2026-08-10T21:00:00Z",
    status: "Overcast",
    temperature: {
      current: 36.8,
      high: 36.8,
      low: 36.8,
      unit: "C",
    },
    wind: {
      speed: 18.5,
      unit: "km/h",
      direction: "E",
    },
  },
  {
    id: "touggourt_1786402800",
    location: {
      city: "Touggourt",
      country: "Algeria",
    },
    time: "2026-08-11T00:00:00Z",
    status: "Rain",
    temperature: {
      current: 33.1,
      high: 33.1,
      low: 33.1,
      unit: "C",
    },
    wind: {
      speed: 15.1,
      unit: "km/h",
      direction: "NE",
    },
  },
  {
    id: "touggourt_1786413600",
    location: {
      city: "Touggourt",
      country: "Algeria",
    },
    time: "2026-08-11T03:00:00Z",
    status: "Showers",
    temperature: {
      current: 30.5,
      high: 30.5,
      low: 30.5,
      unit: "C",
    },
    wind: {
      speed: 13.7,
      unit: "km/h",
      direction: "NE",
    },
  },
  {
    id: "touggourt_1786424400",
    location: {
      city: "Touggourt",
      country: "Algeria",
    },
    time: "2026-08-11T06:00:00Z",
    status: "Snow",
    temperature: {
      current: 31.2,
      high: 31.2,
      low: 31.2,
      unit: "C",
    },
    wind: {
      speed: 14.8,
      unit: "km/h",
      direction: "E",
    },
  },
  {
    id: "touggourt_1786435200",
    location: {
      city: "Touggourt",
      country: "Algeria",
    },
    time: "2026-08-11T09:00:00Z",
    status: "Clear",
    temperature: {
      current: 38.6,
      high: 38.6,
      low: 38.6,
      unit: "C",
    },
    wind: {
      speed: 17.6,
      unit: "km/h",
      direction: "E",
    },
  },
];

export const dailyForecastData: WeatherData[] = [
  {
    id: "2475475-2026-08-11",
    location: {
      city: "Touggourt",
      country: "DZ",
    },
    time: "2026-08-11",
    status: "Clear",
    temperature: {
      current: 35.4, // Averaged across day readings
      high: 43.1, // 316.20 K
      low: 32.0, // 305.15 K
      unit: "C",
    },
    wind: {
      speed: 16.2, // Averaged wind speed in km/h
      unit: "km/h",
      direction: "S",
    },
  },
  {
    id: "2475475-2026-08-12",
    location: {
      city: "Touggourt",
      country: "DZ",
    },
    time: "2026-08-12",
    status: "Clear",
    temperature: {
      current: 34.3,
      high: 40.9, // 314.05 K
      low: 29.3, // 302.48 K
      unit: "C",
    },
    wind: {
      speed: 15.8,
      unit: "km/h",
      direction: "E",
    },
  },
  {
    id: "2475475-2026-08-13",
    location: {
      city: "Touggourt",
      country: "DZ",
    },
    time: "2026-08-13",
    status: "Clear",
    temperature: {
      current: 34.5,
      high: 41.2, // 314.39 K
      low: 30.3, // 303.40 K
      unit: "C",
    },
    wind: {
      speed: 9.3,
      unit: "km/h",
      direction: "SE",
    },
  },
  {
    id: "2475475-2026-08-14",
    location: {
      city: "Touggourt",
      country: "DZ",
    },
    time: "2026-08-14",
    status: "Clear",
    temperature: {
      current: 37.0,
      high: 42.8, // 315.91 K
      low: 32.1, // 305.25 K
      unit: "C",
    },
    wind: {
      speed: 15.2,
      unit: "km/h",
      direction: "SW",
    },
  },
  {
    id: "2475475-2026-08-15",
    location: {
      city: "Touggourt",
      country: "DZ",
    },
    time: "2026-08-15",
    status: "Rain",
    temperature: {
      current: 37.8,
      high: 43.9, // 317.04 K
      low: 32.7, // 305.88 K
      unit: "C",
    },
    wind: {
      speed: 14.8,
      unit: "km/h",
      direction: "SW",
    },
  },
];

export const WEATHER_ICONS: Record<WeatherCondition, IconType> = {
  Clear: WiDaySunny,
  Clouds: WiCloud,
  Overcast: WiCloudy,
  Showers: WiShowers,
  Rain: WiRain,
  Storm: WiThunderstorm,
  Snow: WiSnow,
  Mist: WiFog,
};

export const WEATHER_COLORS: Record<WeatherCondition, string> = {
  Clear: "text-amber-400",
  Clouds: "text-sky-300",
  Overcast: "text-slate-400",
  Showers: "text-cyan-400",
  Rain: "text-blue-500",
  Storm: "text-purple-400",
  Snow: "text-sky-200",
  Mist: "text-teal-300",
};
