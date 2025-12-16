import { useState, useEffect } from "react";

export function useSimulatedData<T>(
    initialData: T,
    generator: (prev: T) => T,
    intervalMs: number = 3000
): T {
    const [data, setData] = useState<T>(initialData);

    useEffect(() => {
        const interval = setInterval(() => {
            setData((prev) => generator(prev));
        }, intervalMs);

        return () => clearInterval(interval);
    }, [generator, intervalMs]);

    return data;
}

// Helper to get random int between min and max
export const getRandomInt = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Helper to jitter a value by a small percentage
export const jitter = (value: number, percentage: number = 5) => {
    const change = value * (percentage / 100);
    const newValue = value + (Math.random() * change * 2 - change);
    return Math.max(0, Math.floor(newValue));
};
