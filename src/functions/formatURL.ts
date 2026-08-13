import { apiKey } from "../data/app";

export default function formatURL(city: string) {
  return `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
}
