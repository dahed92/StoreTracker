import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseFetchResult<T> {
    data: T | null;
    loading: boolean;
    error: Error | null;
    refetch: () => void;
}

export class HttpError extends Error {
    constructor(public status: number, statusText: string) {
        super(`HTTP ${status}${statusText ? ` ${statusText}` : ''}`);
        this.name = 'HttpError';
    }
}

export function useFetch<T = unknown>(
    url: string,
    options?: RequestInit,
): UseFetchResult<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);
    const [tick, setTick] = useState(0);

    const optionsRef = useRef(options);
    optionsRef.current = options;

    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;

        setLoading(true);
        setError(null);

        (async () => {
            try {
                const res = await fetch(url, { ...optionsRef.current, signal });
                if (!res.ok) throw new HttpError(res.status, res.statusText);

                const json = res.status === 204 ? null : ((await res.json()) as T);

                if (!signal.aborted) setData(json);
            } catch (err) {
                if (signal.aborted) return;
                setError(err instanceof Error ? err : new Error(String(err)));
            } finally {
                if (!signal.aborted) setLoading(false);
            }
        })();

        return () => controller.abort();
    }, [url, tick]);

    const refetch = useCallback(() => setTick((t) => t + 1), []);

    return { data, loading, error, refetch };
}