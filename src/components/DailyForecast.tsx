import { useContext } from "react";
import { WEATHER_COLORS } from "../data/data";
import getDayShort from "../functions/getDayShort";
import type { WeatherData } from "../types/weather";
import WeatherIcon from "./WeatherIcon";
import { AppContext } from "../contexts/AppContext";
import useRanger from "../hooks/useRanger";
import DisplayTemp from "./DisplayTemp";

interface DailyForecastProps {
  currentDay: string;
  data: WeatherData;
  forecastList: WeatherData[];
}

export default function DailyForecast({
  currentDay,
  data,
  forecastList,
}: DailyForecastProps) {
  const { unit } = useContext(AppContext);
  const getLineWidth = useRanger(data, forecastList);

  return (
    <div
      className="flex flex-row justify-between items-center h-full w-full p-3 bg-gray-800 rounded-2xl select-none gap-4
      transition-all ease-out hover:bg-gray-700 cursor-default"
    >
      <div className="flex flex-row justify-start items-center w-1/3 lg:1/4 gap-5 ">
        <div className="flex flex-row justify-start items-center text-white text-xl w-1/2">
          {getDayShort(data.time) === currentDay
            ? "Today"
            : getDayShort(data.time)}
        </div>
        <div className="flex flex-row justify-start items-center w-1/2">
          <WeatherIcon
            status={data.status}
            className={`${WEATHER_COLORS[data.status]} text-4xl`}
          />
          <span className="text-md text-white">{data.status}</span>
        </div>
      </div>
      <div className="flex flex-row justify-between items-center w-2/3 lg:w-full lg:gap-2">
        <DisplayTemp
          style="flex justify-center items-center text-sm lg:text-base  text-white font-semibold w-1/8 lg:w-1/13"
          temp={data.temperature.low}
          unit={unit}
        />
        <div className="border-3 lg:border-5 border-black rounded-2xl relative w-5/8 lg:w-11/13">
          <hr
            className="absolute border-3 lg:border-5 border-blue-400 -translate-x-1 -translate-y-1/2 rounded-2xl animate-scale"
            style={{
              width: getLineWidth(),
            }}
          />
        </div>
        <DisplayTemp
          style="flex justify-center items-center text-sm lg:text-base  text-white font-semibold w-1/8 lg:w-1/13"
          temp={data.temperature.high}
          unit={unit}
        />
      </div>
    </div>
  );
}
