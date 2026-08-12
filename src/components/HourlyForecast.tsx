import type { WeatherData } from "../types/weather";
import WeatherIcon from "./WeatherIcon";
import formatTime from "../functions/formatTime";
import { WEATHER_COLORS } from "../data/data";
import { useContext } from "react";
import { AppContext } from "../contexts/AppContext";
import DisplayTemp from "./DisplayTemp";

interface HourlyForecastProps {
  data: WeatherData;
}

export default function HourlyForecast({ data }: HourlyForecastProps) {
  const { unit } = useContext(AppContext);
  return (
    <div
      className="flex flex-col justify-between items-center bg-gray-800 w-fit p-3 rounded-2xl select-none cursor-default
      transition-all ease-out hover:bg-gray-700"
    >
      <span className="text-gray-300 text-sm">{formatTime(data.time)}</span>
      <hr className="text-white w-full border border-black/80" />
      <WeatherIcon
        status={data.status}
        className={`${WEATHER_COLORS[data.status]} text-6xl`}
      />
      <span className="text-sm text-gray-300">{data.status}</span>
      <DisplayTemp
        style="text-white text-2xl font-bold transition-all ease-out"
        temp={data.temperature.current}
        unit={unit}
      />
    </div>
  );
}
