import { useChart } from "../../hooks/useChart";
import { useSimulatedData, jitter } from "../../hooks/useSimulatedData";
import * as echarts from "echarts";

export const CarTypePieChart = () => {
    const initialData = [
        { value: 10, name: "徐工" },
        { value: 37, name: "陕汽" },
        { value: 16, name: "重汽" },
        { value: 37, name: "一汽" },
    ];

    const data = useSimulatedData(
        initialData,
        (prev) => {
            return prev.map((item) => ({
                ...item,
                value: jitter(item.value, 5), // Slight 5% jitter
            }));
        },
        5000
    ); // Slower update for pie chart

    const colors = ["#eab308", "#3b82f6", "#ef4444", "#8b5cf6"];

    const option: echarts.EChartsOption = {
        tooltip: { trigger: "item" },
        legend: {
            data: ["徐工", "陕汽", "重汽", "一汽"],
            right: 10,
            textStyle: { color: "#fff" },
        },
        title: [
            {
                text: "C段 7辆",
                left: "12%",
                bottom: "5%",
                textStyle: { color: "#fff", fontSize: 12 },
            },
            {
                text: "商州 99辆",
                left: "37%",
                bottom: "5%",
                textStyle: { color: "#fff", fontSize: 12 },
            },
            {
                text: "惠州 61辆",
                left: "62%",
                bottom: "5%",
                textStyle: { color: "#fff", fontSize: 12 },
            },
            {
                text: "京唐 17辆",
                left: "87%",
                bottom: "5%",
                textStyle: { color: "#fff", fontSize: 12 },
            },
        ],
        series: [
            {
                type: "pie",
                radius: ["40%", "60%"],
                center: ["15%", "50%"],
                data: data,
                label: { show: false },
                labelLine: { show: false },
                itemStyle: { color: (params) => colors[params.dataIndex % 4] },
            },
            {
                type: "pie",
                radius: ["40%", "60%"],
                center: ["40%", "50%"],
                data: data,
                label: { show: false },
                labelLine: { show: false },
                itemStyle: { color: (params) => colors[params.dataIndex % 4] },
            },
            {
                type: "pie",
                radius: ["40%", "60%"],
                center: ["65%", "50%"],
                data: data,
                label: { show: false },
                labelLine: { show: false },
                itemStyle: { color: (params) => colors[params.dataIndex % 4] },
            },
            {
                type: "pie",
                radius: ["40%", "60%"],
                center: ["90%", "50%"],
                data: data,
                label: { show: false },
                labelLine: { show: false },
                itemStyle: { color: (params) => colors[params.dataIndex % 4] },
            },
        ],
    };

    const chartRef = useChart(option);

    return (
        <div
            style={{ display: "flex", flexDirection: "column", height: "100%" }}
        >
            <div style={{ padding: "0 0 10px 10px" }}>
                <select
                    style={{
                        background: "rgba(6, 18, 40, 0.7)",
                        color: "#fff",
                        border: "1px solid #3b82f6",
                        padding: "4px 8px",
                        outline: "none",
                    }}
                >
                    <option>主机厂</option>
                </select>
            </div>
            <div ref={chartRef} style={{ flex: 1, width: "100%" }} />
        </div>
    );
};
