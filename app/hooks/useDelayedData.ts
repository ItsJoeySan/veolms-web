"use client";

import { useState, useEffect } from "react";

interface DelayedDataResult<T> {
  data: T | null;
  loading: boolean;
}

export function useDelayedData<T>(
  fetcher: () => T | Promise<T>,
  delay = 1200
): DelayedDataResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const start = performance.now();

    const load = async () => {
      const result = await Promise.resolve(fetcher());
      const elapsed = performance.now() - start;
      const remaining = Math.max(0, delay - elapsed);

      setTimeout(() => {
        if (!cancelled) {
          setData(result);
          setLoading(false);
        }
      }, remaining);
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [fetcher, delay]);

  return { data, loading };
}
