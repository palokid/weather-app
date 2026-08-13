import { WEATHER_PRECEDENCE } from "../data/data";
import type {
  ForecastResponse,
  Weather,
  WeatherData,
  WeatherDataResponse,
} from "../types/weather";
import { getWeatherCondition } from "./getWeatherCondition";

function formatWindSpeed(speed: number) {
  return Math.round(speed * 3.6);
}

function formatWeatherDataResponse(
  weather: WeatherDataResponse,
  city: string,
  country: string,
): WeatherData {
  const data = {} as WeatherData;
  data.id = crypto.randomUUID();
  data.location = { city: city, country: country };
  data.time = weather.dt_txt;
  data.status = getWeatherCondition(weather.weather[0].id);
  data.temperature = {
    current: Math.round(weather.main.temp),
    feels_like: weather.main.feels_like,
    high: weather.main.temp_max,
    low: weather.main.temp_min,
    unit: "C",
  };
  data.wind = {
    speed: formatWindSpeed(weather.wind.speed),
    unit: "km/h",
  };
  return data;
}

function formatWeatherResponseList(
  dataList: WeatherDataResponse[],
  city: string,
  country: string,
): WeatherData[] {
  const hourlyForecastData = [] as WeatherData[];
  for (const weather of dataList) {
    const data = formatWeatherDataResponse(weather, city, country);
    hourlyForecastData.push(data);
  }

  return hourlyForecastData;
}

function formatDailyWeather(dataList: WeatherData[]): WeatherData {
  const data = {} as WeatherData;

  data.id = crypto.randomUUID();
  data.location = dataList[0].location;
  data.time = dataList[0].time;
  data.status = dataList.reduce((prev, curr) => {
    const previous = WEATHER_PRECEDENCE[prev];
    const current = WEATHER_PRECEDENCE[curr.status];
    return previous > current ? prev : curr.status;
  }, dataList[0].status);
  data.temperature = {
    current: Math.round(
      dataList.reduce((acc, v) => acc + v.temperature.current, 0) /
        dataList.length,
    ),
    feels_like: Math.round(
      dataList.reduce((acc, v) => acc + v.temperature.feels_like, 0) /
        dataList.length,
    ),
    high: Math.round(
      dataList.reduce((prev, curr) => {
        return prev < curr.temperature.high ? curr.temperature.high : prev;
      }, dataList[0].temperature.high),
    ),
    low: Math.round(
      dataList.reduce((prev, curr) => {
        return prev > curr.temperature.low ? curr.temperature.low : prev;
      }, dataList[0].temperature.low),
    ),
    unit: "C",
  };

  data.wind = {
    speed: Math.round(
      dataList.reduce((acc, v) => acc + v.wind.speed, 0) / dataList.length,
    ),
    unit: "mph",
  };

  return data;
}

function formatFiveDaysWeather(dataList: WeatherData[]): WeatherData[] {
  const fiveDaysWeatherList = [] as WeatherData[];

  for (let i = 0; i < dataList.length; i += 8) {
    const currentDayData = formatDailyWeather(dataList.slice(i, i + 8));
    fiveDaysWeatherList.push(currentDayData);
  }

  return fiveDaysWeatherList;
}

function formatCitiesForecastData(dataList: ForecastResponse[]) {
  const cities: WeatherData[] = [];
  for (const data of dataList) {
    const list = data.list.slice(0, 8);
    const city: WeatherData = formatDailyWeather(
      formatWeatherResponseList(list, data.city.name, data.city.country),
    );
    cities.push(city);
  }

  return cities;
}

export default function formatForecastResponse(
  data: ForecastResponse[],
): Weather {
  if (data) {
    const userCity = data[0] ? data[0] : data[1];
    const weatherList = formatWeatherResponseList(
      userCity.list,
      userCity.city.name,
      userCity.city.country,
    );
    const hourlyForecastData = weatherList.slice(0, 8);

    const currentWeather = formatDailyWeather(hourlyForecastData);
    const dailyForecastData = formatFiveDaysWeather(weatherList);

    const citiesForecastData = formatCitiesForecastData(data.slice(1));

    return {
      currentWeatherData: currentWeather,
      hourlyForecastData: hourlyForecastData,
      dailyForecastData: dailyForecastData,
      citiesForecastData: citiesForecastData,
    };
  }
}
