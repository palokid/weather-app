import formatTemp from "../functions/formatTemp";
import type { TemperatureUnit } from "../types/weather";

interface DisplayTemperatureProps {
  style: string;
  text?: string;
  temp: number;
  unit: TemperatureUnit;
}

export default function DisplayTemp({
  style,
  text = "",
  temp,
  unit,
}: DisplayTemperatureProps) {
  return (
    <>
      <span
        className={`${style} ${unit === "F" ? "animate-fade-in" : "animate-fade-out hidden"}`}
      >
        {text}
        {formatTemp(unit, temp)}°
      </span>
      <span
        className={`${style} ${unit === "C" ? "animate-fade-in" : "animate-fade-out hidden"}`}
      >
        {text}
        {formatTemp(unit, temp)}°
      </span>
    </>
  );
}
