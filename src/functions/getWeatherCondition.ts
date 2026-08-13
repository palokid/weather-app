import type { WeatherCondition } from "../types/weather";

export function getWeatherCondition(code: number): WeatherCondition {
  switch (true) {
    // Group 2xx: Thunderstorm
    case code >= 200 && code < 300:
      return "Storm";

    // Group 3xx: Drizzle
    case code >= 300 && code < 400:
      return "Showers";

    // Group 5xx: Rain
    case code >= 500 && code <= 504:
    case code === 511: // Freezing rain
      return "Rain";

    case code >= 520 && code <= 531: // Shower rain variants
      return "Showers";

    // Group 6xx: Snow
    case code >= 600 && code < 700:
      return "Snow";

    // Group 7xx: Atmosphere (Mist, Smoke, Haze, Fog, Dust, Tornado, etc.)
    case code >= 700 && code < 800:
      return "Mist";

    // Group 800: Clear
    case code === 800:
      return "Clear";

    // Group 80x: Clouds
    case code === 801: // Few clouds (11-25%)
    case code === 802: // Scattered clouds (25-50%)
      return "Clouds";

    case code === 803: // Broken clouds (51-84%)
    case code === 804: // Overcast clouds (85-100%)
      return "Overcast";

    default:
      return "Clear";
  }
}
