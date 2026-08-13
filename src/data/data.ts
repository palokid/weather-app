import { type WeatherCondition } from "../types/weather";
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

export const WEATHER_PRECEDENCE: Record<string, number> = {
  "clear sky": 1,
  "few clouds": 2,
  "scattered clouds": 3,
  "broken clouds": 4,
  mist: 5,
  "shower rain": 6,
  rain: 7,
  snow: 8,
  thunderstorm: 9,
};
