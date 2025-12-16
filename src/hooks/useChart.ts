import { useEffect, useRef } from "react";
import * as echarts from "echarts";

export const useChart = (option: echarts.EChartsOption) => {
    const chartRef = useRef<HTMLDivElement>(null);
    const chartInstance = useRef<echarts.ECharts | null>(null);

    useEffect(() => {
        if (!chartRef.current) return;

        if (!chartInstance.current) {
            chartInstance.current = echarts.init(chartRef.current);
        }

        chartInstance.current.setOption(option);
    }, [option]);

    // Handle resizing with ResizeObserver
    useEffect(() => {
        if (!chartRef.current) return;

        const chart = chartInstance.current;
        if (!chart) return;

        const resizeObserver = new ResizeObserver(() => {
            chart.resize();
        });

        resizeObserver.observe(chartRef.current);

        return () => {
            resizeObserver.disconnect();
            // Dispose chart only on component unmount
            // chart.dispose();
        };
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            chartInstance.current?.dispose();
            chartInstance.current = null;
        };
    }, []);

    return chartRef;
};
