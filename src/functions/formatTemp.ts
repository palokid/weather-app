import type { TemperatureUnit } from "../types/weather";

export default function formatTemp(unit: TemperatureUnit, value: number) {
  switch (unit) {
    case "C":
      return value;

    case "F":
      return Math.round(value * (9 / 5) + 32);
  }
}
