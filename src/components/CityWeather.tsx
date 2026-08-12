import { useContext } from "react";
import { WEATHER_COLORS } from "../data/data";
import type { WeatherData } from "../types/weather";
import WeatherIcon from "./WeatherIcon";
import { AppContext } from "../contexts/AppContext";
import DisplayTemp from "./DisplayTemp";

interface CityWeatherProps {
  data: WeatherData;
}

export default function CityWeather({ data }: CityWeatherProps) {
  const { unit } = useContext(AppContext);
  return (
    <div
      className="flex flex-row justify-between items-center rounded-xl w-full select-none
      p-3 bg-gray-800 transition-all ease-out hover:bg-gray-700 cursor-default"
    >
      <div className="flex flex-col justify-center items-start">
        <div className="flex flex-col justify-center items-start">
          <span className="text-gray-300 text-sm">{data.location.country}</span>
          <span className="text-white font-semibold text-2xl">
            {data.location.city}
          </span>
        </div>
        <span className="text-gray-200">{data.status}</span>
      </div>
      <div className="flex flex-col justify-center items-center">
        <WeatherIcon
          status={data.status}
          className={`${WEATHER_COLORS[data.status]} text-6xl`}
        />
        <DisplayTemp
          style="text-white font-semibold text-xl"
          temp={data.temperature.current}
          unit={unit}
        />
      </div>
    </div>
  );
}
