import { useState, useEffect } from "react";
import axios from "axios";

function useAxiosFetch(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(url, {
          signal: controller.signal,
        });

        setData(response.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

export default useAxiosFetch;