import { useChart } from "../../hooks/useChart";
import { useSimulatedData, jitter } from "../../hooks/useSimulatedData";
import * as echarts from "echarts";

export const HandoverRateChart = () => {
    const initialData = {
        values: [82, 35, 23, 70],
        total: 70,
    };

    const data = useSimulatedData(
        initialData,
        (prev) => ({
            values: prev.values.map((v) => jitter(v, 3)),
            total: jitter(70, 1),
        }),
        4000
    );

    const option: echarts.EChartsOption = {
        tooltip: { trigger: "item" },
        angleAxis: {
            max: 100,
            startAngle: 90,
            clockwise: false,
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { show: false },
            splitLine: { show: false },
        },
        radiusAxis: {
            type: "category",
            data: ["C段", "商州", "惠州", "京唐"],
            z: 10,
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { show: false },
        },
        polar: {
            radius: ["20%", "90%"],
        },
        series: [
            {
                type: "bar",
                data: data.values,
                coordinateSystem: "polar",
                barWidth: 15,
                itemStyle: {
                    borderRadius: 5,
                    color: (params: any) => {
                        const colors = [
                            "#06b6d4",
                            "#3b82f6",
                            "#8b5cf6",
                            "#a855f7",
                        ];
                        return colors[params.dataIndex] || "#06b6d4";
                    },
                },
                label: {
                    show: true,
                    position: "middle",
                    formatter: "{b} {c}%",
                },
            },
        ],
    };

    const chartRef = useChart(option);

    return (
        <div
            style={{ display: "flex", flexDirection: "column", height: "100%" }}
        >
            <div style={{ marginBottom: "10px", color: "#e0f2fe" }}>
                平均接管率{" "}
                <span style={{ fontSize: "20px", fontWeight: "bold" }}>
                    {data.total}%
                </span>
            </div>
            <div ref={chartRef} style={{ flex: 1, width: "100%" }} />
        </div>
    );
};
