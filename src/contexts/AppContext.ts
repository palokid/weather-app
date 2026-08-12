import { createContext } from "react";
import type { TemperatureUnit } from "../types/weather";

interface AppContextType {
  unit: TemperatureUnit;
}
export const AppContext = createContext<AppContextType>({ unit: "C" });
