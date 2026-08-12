import {
  citiesForecastData,
  currentWeatherData,
  dailyForecastData,
  hourlyForecastData,
} from "../data/data";

import TopBar from "./TopBar";
import type { TemperatureUnit } from "../types/weather";
import { AppContext } from "../contexts/AppContext";
import { useState } from "react";
import Weather from "./Weather";

function App() {
  const [unit, setUnit] = useState<TemperatureUnit>("C");

  return (
    <>
      <AppContext.Provider value={{ unit: unit }}>
        <div className="flex flex-col h-full w-full lg:px-30 p-5 lg:p-10 items-stretch gap-10">
          <TopBar
            value={unit}
            updateValue={(value: TemperatureUnit) => setUnit(value)}
          />
          <Weather
            currentWeatherData={currentWeatherData}
            dailyForecastData={dailyForecastData}
            hourlyForecastData={hourlyForecastData}
            citiesForecastData={citiesForecastData}
          />
        </div>
      </AppContext.Provider>
    </>
  );
}

export default App;
