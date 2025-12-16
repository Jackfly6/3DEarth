import { useChart } from "../../hooks/useChart";
import { useSimulatedData, jitter } from "../../hooks/useSimulatedData";
import * as echarts from "echarts";

export const MileageChart = () => {
    const initialData = {
        miles: [1000, 500, 700, 300],
        boxes: [150, 40, 100, 80],
        totalMiles: 1200,
        totalBoxes: 60,
    };

    const data = useSimulatedData(
        initialData,
        (prev) => ({
            miles: prev.miles.map((v) => jitter(v, 2)),
            boxes: prev.boxes.map((v) => jitter(v, 5)),
            totalMiles: jitter(1200, 1),
            totalBoxes: jitter(60, 2),
        }),
        3000
    );

    const option: echarts.EChartsOption = {
        tooltip: {
            trigger: "axis",
            axisPointer: { type: "shadow" },
        },
        grid: {
            left: "3%",
            right: "4%",
            bottom: "3%",
            top: "15%",
            containLabel: true,
        },
        legend: {
            data: ["行驶里程", "累计箱量"],
            textStyle: { color: "#fff" },
            top: 0,
        },
        xAxis: {
            type: "category",
            data: ["C段", "莆州", "惠州", "京唐"],
            axisLine: { lineStyle: { color: "#333" } },
            axisLabel: { color: "#aaa" },
        },
        yAxis: [
            {
                type: "value",
                name: "(千米)",
                nameTextStyle: { color: "#aaa" },
                splitLine: { show: false },
                axisLabel: { color: "#aaa" },
            },
            {
                type: "value",
                name: "(箱)",
                nameTextStyle: { color: "#aaa" },
                splitLine: { lineStyle: { type: "dashed", color: "#333" } },
                axisLabel: { color: "#aaa" },
            },
        ],
        series: [
            {
                name: "行驶里程",
                type: "bar",
                barWidth: 10,
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: "#06b6d4" },
                        { offset: 1, color: "#164e63" },
                    ]),
                    borderRadius: [5, 5, 0, 0],
                },
                data: data.miles,
            },
            {
                name: "累计箱量",
                type: "bar",
                yAxisIndex: 1,
                barWidth: 10,
                itemStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: "#8b5cf6" },
                        { offset: 1, color: "#4c1d95" },
                    ]),
                    borderRadius: [5, 5, 0, 0],
                },
                data: data.boxes,
            },
        ],
    };

    const chartRef = useChart(option);

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                gap: "10px",
            }}
        >
            <div style={{ display: "flex", gap: "20px", paddingLeft: "10px" }}>
                <div>
                    <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                        累计里程
                    </div>
                    <div
                        style={{
                            fontSize: "20px",
                            fontWeight: "bold",
                            color: "#fff",
                        }}
                    >
                        {data.totalMiles}{" "}
                        <span style={{ fontSize: "12px", color: "#06b6d4" }}>
                            KM
                        </span>
                    </div>
                </div>
                <div>
                    <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                        累计箱量
                    </div>
                    <div
                        style={{
                            fontSize: "20px",
                            fontWeight: "bold",
                            color: "#fff",
                        }}
                    >
                        {data.totalBoxes}{" "}
                        <span style={{ fontSize: "12px", color: "#8b5cf6" }}>
                            TEU
                        </span>
                    </div>
                </div>
            </div>
            <div ref={chartRef} style={{ flex: 1, width: "100%" }} />
        </div>
    );
};
