import { useChart } from "../../hooks/useChart";
import {
    useSimulatedData,
    jitter,
    getRandomInt,
} from "../../hooks/useSimulatedData";
import * as echarts from "echarts";

export const FaultAnalysisChart = () => {
    const initialData = {
        unknown: [23, 17, 30, 3],
        hardware: [17, 37, 42, 23],
        driverlessHard: [26, 8, 25, 27],
        driverlessSoft: [43, 34, 33, 18],
        total: 6,
    };

    const data = useSimulatedData(
        initialData,
        (prev) => ({
            unknown: prev.unknown.map((v) => jitter(v, 4)),
            hardware: prev.hardware.map((v) => jitter(v, 4)),
            driverlessHard: prev.driverlessHard.map((v) => jitter(v, 4)),
            driverlessSoft: prev.driverlessSoft.map((v) => jitter(v, 4)),
            total: getRandomInt(5, 8),
        }),
        4500
    );

    const option: echarts.EChartsOption = {
        tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
        legend: {
            data: [
                "未知",
                "底盘及车辆硬件故障",
                "无人驾驶硬件故障",
                "无人驾驶软件故障",
            ],
            textStyle: { color: "#aaa", fontSize: 10 },
            top: 0,
            itemWidth: 8,
            itemHeight: 8,
        },
        grid: {
            left: "3%",
            right: "4%",
            bottom: "3%",
            top: "25%",
            containLabel: true,
        },
        xAxis: {
            type: "value",
            splitLine: { show: false },
            axisLabel: { show: false },
        },
        yAxis: {
            type: "category",
            data: ["C段", "商州", "惠州", "京唐"],
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: "#fff" },
        },
        series: [
            {
                name: "未知",
                type: "bar",
                stack: "total",
                label: { show: true },
                emphasis: { focus: "series" },
                data: data.unknown,
                itemStyle: { color: "#3b82f6" },
            },
            {
                name: "底盘及车辆硬件故障",
                type: "bar",
                stack: "total",
                label: { show: true },
                emphasis: { focus: "series" },
                data: data.hardware,
                itemStyle: { color: "#8b5cf6" },
            },
            {
                name: "无人驾驶硬件故障",
                type: "bar",
                stack: "total",
                label: { show: true },
                emphasis: { focus: "series" },
                data: data.driverlessHard,
                itemStyle: { color: "#ef4444" },
            },
            {
                name: "无人驾驶软件故障",
                type: "bar",
                stack: "total",
                label: { show: true },
                emphasis: { focus: "series" },
                data: data.driverlessSoft,
                itemStyle: { color: "#22c55e" },
            },
        ],
    };

    const chartRef = useChart(option);

    return (
        <div
            style={{ display: "flex", flexDirection: "column", height: "100%" }}
        >
            <div style={{ marginBottom: "10px", color: "#e0f2fe" }}>
                故障总数{" "}
                <span style={{ fontSize: "20px", fontWeight: "bold" }}>
                    {data.total}
                </span>
            </div>
            <div ref={chartRef} style={{ flex: 1, width: "100%" }} />
        </div>
    );
};
