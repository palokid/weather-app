import type { WeatherData } from "../types/weather";
import WeatherIcon from "./WeatherIcon";
import { FaWind } from "react-icons/fa";
import formatTime from "../functions/formatTime";
import { useContext } from "react";
import { AppContext } from "../contexts/AppContext";
import DisplayTemp from "./DisplayTemp";

interface CurrentWeatherProps {
  data: WeatherData;
}

export default function CurrentWeather({ data }: CurrentWeatherProps) {
  const { unit } = useContext(AppContext);
  return (
    <>
      <div
        className="flex flex-row justify-between items-stretch p-4 bg-gray-800 rounded-2xl gap-5 w-full h-full
        cursor-default select-none transition-all ease-out hover:bg-gray-700"
      >
        <div className="flex flex-col justify-between items-start gap-5 h-full">
          <DisplayTemp
            style="text-white text-6xl font-bold"
            temp={data.temperature.current}
            unit={unit}
          />
          <div className="flex flex-row justify-center items-center gap-3">
            <WeatherIcon
              status={data.status}
              className="text-blue-200 text-4xl"
            />
            <span className="text-gray-400 text-sm">{data.status}</span>
          </div>
          <div className="flex flex-row justify-start items-center w-fit h-fit ">
            <DisplayTemp
              text="Feel like: "
              style="text-white text-sm"
              temp={Math.round(
                (data.temperature.high + data.temperature.low) / 2,
              )}
              unit={unit}
            />
          </div>
        </div>
        <div className="flex flex-col justify-between items-end gap-5">
          <div className="flex flex-col justify-center items-end w-full">
            <span className="text-white text-2xl">{data.location.city}</span>
            <span className="text-white text-sm">{formatTime(data.time)}</span>
          </div>
          <div className="flex flex-row justify-end items-center gap-2 w-full">
            <FaWind className="text-amber-400" />
            <span className="text-white">{data.wind.speed}</span>
            <span className="text-white">{data.wind.unit}</span>
          </div>
          <div className="flex flex-row justify-end items-stretch gap-1">
            <DisplayTemp
              style="text-white text-sm"
              temp={data.temperature.low}
              unit={unit}
            />
            <DisplayTemp
              text="to "
              style="text-white text-sm"
              temp={data.temperature.high}
              unit={unit}
            />
          </div>
        </div>
      </div>
    </>
  );
}
