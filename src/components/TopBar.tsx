import { IoIosSearch } from "react-icons/io";
import { WiCelsius, WiFahrenheit } from "react-icons/wi";
import type { TemperatureUnit } from "../types/weather";
import { useCallback, useRef, useState } from "react";

interface TopBarProps {
  updateURL: (v: string) => void;
  temp: TemperatureUnit;
  updateTemp: (v: TemperatureUnit) => void;
}

export default function TopBar({ updateURL, temp, updateTemp }: TopBarProps) {
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const sendURL = useCallback(() => {
    updateURL(inputValue);
    setInputValue("");
  }, [inputValue, updateURL]);

  return (
    <div className="flex flex-row justify-between items-stretch w-full h-9">
      <div
        className="flex flex-row justify-center items-center bg-gray-800 rounded-2xl p-2
        gap-2 w-3/5 lg:w-1/4"
      >
        <IoIosSearch
          className="text-gray-300 text-xl cursor-pointer hover:scale-105 hover:font-bold transition-all ease-in"
          onClick={sendURL}
        />
        <input
          className="text-white text-xl w-full outline-none py-2 pr-2"
          spellCheck={false}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => (e.key === "Enter" ? sendURL() : null)}
          placeholder="Search city..."
          ref={inputRef}
        />
      </div>
      <div
        className="flex flex-row justify-center items-center rounded-4xl  bg-gray-800
        w-1/6 md:w-1/10 lg:w-1/14 h-full *:cursor-pointer"
      >
        <WiCelsius
          className={`w-1/2 h-full rounded-4xl transition-all ease-out
          ${temp === "C" ? "bg-white text-black scale-105 font-extrabold" : "bg-gray-800 text-white"}`}
          onClick={() => updateTemp("C")}
        />
        <WiFahrenheit
          className={`w-1/2 h-full rounded-4xl transition-all ease-out
          ${temp === "F" ? "bg-white text-black scale-105 font-extrabold" : "bg-gray-800 text-white"} `}
          onClick={() => updateTemp("F")}
        />
      </div>
    </div>
  );
}
