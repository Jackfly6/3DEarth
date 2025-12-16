import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import "echarts-gl";
import styles from "./style.module.css";

// Placeholder or base64 configs could go here, but for now we rely on a clean setup.

export const Earth3D = () => {
    const chartRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!chartRef.current) return;

        const myChart = echarts.init(chartRef.current);

        const option = {
            backgroundColor: "transparent",
            globe: {
                baseTexture: "/src/assets/earth-skin.png", // We will need to add this or it will be black/default
                shading: "lambert",
                environment: "none", // Transparent background
                atmosphere: {
                    show: true,
                    offset: 5,
                    color: "#00aaff",
                    glowPower: 10,
                    innerGlowPower: 5,
                },
                light: {
                    ambient: {
                        intensity: 0.8,
                    },
                    main: {
                        intensity: 0.4,
                    },
                },
                viewControl: {
                    autoRotate: true,
                    autoRotateSpeed: 5,
                    distance: 200,
                    alpha: 20,
                    beta: 180,
                },
            },
            series: [
                // We can add scatter3D for the points (China map cities)
            ],
        };

        // If we don't have the texture, we might want a fallback.
        // But let's try to see if ECharts renders a default sphere if texture is missing.
        // Alternatively, we can use environment color.

        myChart.setOption(option);

        const handleResize = () => {
            myChart.resize();
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            myChart.dispose();
        };
    }, []);

    return <div ref={chartRef} className={styles.container} />;
};
