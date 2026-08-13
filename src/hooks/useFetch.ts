import { useEffect, useState } from "react";
import type { ForecastResponse } from "../types/weather";

export default function useFetch(citiesURLs: string[]) {
  const [isLoading, setIsLoading] = useState(true);
  const [result, setResult] = useState<ForecastResponse[] | null>(null);
  const [error, setError] = useState<string>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await Promise.allSettled(
          citiesURLs.map(async (cityURL) => {
            const res = await fetch(cityURL);
            if (!res.ok) {
              if (res.status === 404) setError("City not found");
              else setError("Something bad happened");

              return null;
            }
            return (await res.json()) as ForecastResponse;
          }),
        );

        const res: ForecastResponse[] = response
          .filter(
            (res): res is PromiseFulfilledResult<ForecastResponse> =>
              res.status === "fulfilled",
          )
          .map((result) => result.value);

        setResult(res);
        setIsLoading(false);
      } catch (error) {
        console.error("Error: ", error);
      }
    };

    fetchData();
  }, [citiesURLs]);

  return {
    result,
    isLoading,
    error,
    setError,
  };
}
