
import { useState, useEffect } from "react";
import axios from "axios";

function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [retryCount, setRetryCount] = useState(0);

  const retry = () => {
    setRetryCount((count) => count + 1);
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get<T>(url, {
          signal: controller.signal,
        });

        setData(response.data);
      } catch {
        if (!controller.signal.aborted) {
          setError("Something went wrong while fetching data.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url, retryCount]);

  return { data, loading, error, retry };
}

export default useFetch;
