import CurrentWeather from "./CurrentWeather";
import HourlyForecast from "./HourlyForecast";
import getDayShort from "../functions/getDayShort";
import CityWeather from "./CityWeather";
import DailyForecast from "./DailyForecast";
import type { WeatherData } from "../types/weather";

interface WeatherProps {
  currentWeatherData: WeatherData;
  dailyForecastData: WeatherData[];
  hourlyForecastData: WeatherData[];
  citiesForecastData: WeatherData[];
}

export default function Weather({
  currentWeatherData,
  dailyForecastData,
  hourlyForecastData,
  citiesForecastData,
}: WeatherProps) {
  return (
    <div className="flex flex-col justify-center items-stretch gap-10 animate-fade-in">
      <div className="flex lg:flex-row flex-col justify-start items-stretch gap-15 w-full flex-1">
        <div className="w-full md:w-full lg:w-1/4">
          <CurrentWeather data={currentWeatherData} />
        </div>
        <div
          className="flex flex-row flex-wrap lg:flex-nowrap gap-3 lg:gap-1 justify-between lg:justify-between
              lg:items-stretch items-center flex-1"
        >
          {hourlyForecastData.map((data) => (
            <HourlyForecast data={data} key={data.id} />
          ))}
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-start items-stretch w-full gap-10 lg:gap-15 h-full">
        <div className="flex flex-col w-full lg:w-1/4 gap-4">
          <span className="text-white text-xl select-none">
            Other large cities
          </span>
          {citiesForecastData
            .filter(
              (city) => city.location.city != currentWeatherData.location.city,
            )
            .map((data) => (
              <CityWeather data={data} key={data.id} />
            ))}
        </div>
        <div className="flex flex-col justify-center h-full lg:w-3/4 gap-4 flex-1 items-stretch">
          <span className="text-white text-xl select-none">5-day forecast</span>
          {dailyForecastData.map((data) => (
            <DailyForecast
              currentDay={getDayShort(currentWeatherData.time)}
              data={data}
              key={data.id}
              forecastList={dailyForecastData}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
