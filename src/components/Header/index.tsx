import { useState, useEffect } from "react";
import { Settings, User } from "lucide-react";
import styles from "./style.module.css";

export const Header = () => {
    const [time, setTime] = useState<string>("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            // Format: 2021年12月28 16:37:04
            const yyyy = now.getFullYear();
            const MM = String(now.getMonth() + 1).padStart(2, "0");
            const dd = String(now.getDate()).padStart(2, "0");
            const HH = String(now.getHours()).padStart(2, "0");
            const mm = String(now.getMinutes()).padStart(2, "0");
            const ss = String(now.getSeconds()).padStart(2, "0");

            setTime(`${yyyy}年${MM}月${dd} ${HH}:${mm}:${ss}`);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <span style={{ color: "#3b82f6" }}>TRUNK</span>
                <span className={styles.logoText}>主线科技</span>
            </div>

            <div className={styles.title}>主线科技数据监控平台</div>

            <div className={styles.controls}>
                <span>{time}</span>
                <Settings className={styles.icon} size={20} />
                <User className={styles.icon} size={20} />
            </div>
        </header>
    );
};
