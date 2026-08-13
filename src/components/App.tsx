import TopBar from "./TopBar";
import type { TemperatureUnit } from "../types/weather";
import { AppContext } from "../contexts/AppContext";
import { useState } from "react";
import Weather from "./Weather";
import useFetch from "../hooks/useFetch";
import formatForecastResponse from "../functions/formatForecastResponse";
import LoadingWidget from "./LoadingWidget";
import getURLList from "../functions/getURLList";
import ErrorWidget from "./ErrorWidget";

function App() {
  const [citiesURLs, setCitiesURLs] = useState(
    getURLList(["touggourt", "tokyo", "london", "new york"]),
  );
  const { result, isLoading, error, setError } = useFetch(citiesURLs);
  const data = result ? formatForecastResponse(result) : null;
  const [unit, setUnit] = useState<TemperatureUnit>("C");

  return (
    <>
      <AppContext.Provider value={{ unit }}>
        <div className="flex flex-col h-full w-full lg:px-30 p-5 lg:p-10 items-stretch gap-10">
          <TopBar
            updateURL={(value: string) =>
              setCitiesURLs(getURLList([value, "tokyo", "london", "new york"]))
            }
            temp={unit}
            updateTemp={(value: TemperatureUnit) => setUnit(value)}
          />
          {error ? (
            <ErrorWidget error={error} closeWidget={() => setError(null)} />
          ) : isLoading ? (
            <LoadingWidget />
          ) : data ? (
            <Weather
              currentWeatherData={data.currentWeatherData}
              dailyForecastData={data.dailyForecastData}
              hourlyForecastData={data.hourlyForecastData}
              citiesForecastData={data.citiesForecastData}
            />
          ) : null}
        </div>
      </AppContext.Provider>
    </>
  );
}

export default App;
