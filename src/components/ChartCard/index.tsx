import type { ReactNode } from "react";
import styles from "./style.module.css";

interface ChartCardProps {
    title: string;
    children: ReactNode;
    className?: string;
    style?: React.CSSProperties;
}

export const ChartCard = ({
    title,
    children,
    className,
    style,
}: ChartCardProps) => {
    return (
        <div className={`${styles.card} ${className || ""}`} style={style}>
            <div className={styles.cornerTopRight} />
            <div className={styles.cornerBottomLeft} />
            <div className={styles.title}>{title}</div>
            <div
                style={{
                    flex: 1,
                    position: "relative",
                    width: "100%",
                    minHeight: 0,
                }}
            >
                {children}
            </div>
        </div>
    );
};
