import { WEATHER_ICONS } from "../data/data";
import type { WeatherCondition } from "../types/weather";

interface WeatherIconProps {
  status: WeatherCondition;
  className?: string;
}

export default function WeatherIcon({
  status,
  className = "",
}: WeatherIconProps) {
  const IconComponent = WEATHER_ICONS[status];

  return <IconComponent className={className} />;
}
