import { useChart } from "../../hooks/useChart";
import { useSimulatedData, jitter } from "../../hooks/useSimulatedData";
import * as echarts from "echarts";

export const OperationEfficiencyChart = () => {
    const initialData = {
        time: [60, 50, 40, 10],
        efficiency: [2, 1.5, 1.8, 0.5],
        totalTime: 60,
        avgEfficiency: 2,
    };

    const data = useSimulatedData(
        initialData,
        (prev) => ({
            time: prev.time.map((v) => jitter(v, 2)),
            efficiency: prev.efficiency.map((v) =>
                Number(jitter(v, 5).toFixed(1))
            ), // Keep 1 decimal
            totalTime: jitter(60, 2),
            avgEfficiency: Number(jitter(2, 5).toFixed(1)),
        }),
        3500
    );

    const option: echarts.EChartsOption = {
        tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
        grid: {
            left: "3%",
            right: "4%",
            bottom: "3%",
            top: "20%",
            containLabel: true,
        },
        legend: {
            data: ["作业时间", "平均效率"],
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
                name: "(h)",
                splitLine: { show: false },
                axisLabel: { color: "#aaa" },
            },
            {
                type: "value",
                name: "(%)",
                splitLine: { lineStyle: { type: "dashed", color: "#333" } },
                axisLabel: { color: "#aaa" },
            },
        ],
        series: [
            {
                name: "作业时间",
                type: "bar",
                barWidth: 10,
                itemStyle: { color: "#22c55e", borderRadius: [5, 5, 0, 0] },
                data: data.time,
            },
            {
                name: "平均效率",
                type: "bar",
                yAxisIndex: 1,
                barWidth: 10,
                itemStyle: { color: "#3b82f6", borderRadius: [5, 5, 0, 0] },
                data: data.efficiency,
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
                        作业时间
                    </div>
                    <div
                        style={{
                            fontSize: "20px",
                            fontWeight: "bold",
                            color: "#fff",
                        }}
                    >
                        {data.totalTime}{" "}
                        <span style={{ fontSize: "12px" }}>h</span>
                    </div>
                </div>
                <div>
                    <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                        平均效率
                    </div>
                    <div
                        style={{
                            fontSize: "20px",
                            fontWeight: "bold",
                            color: "#fff",
                        }}
                    >
                        {data.avgEfficiency}%
                    </div>
                </div>
            </div>
            <div ref={chartRef} style={{ flex: 1, width: "100%" }} />
        </div>
    );
};
