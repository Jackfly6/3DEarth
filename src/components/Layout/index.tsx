import type { ReactNode } from "react";
import { Header } from "../Header";
import styles from "./style.module.css";

interface DashboardLayoutProps {
    leftPanel: ReactNode;
    rightPanel: ReactNode;
    bottomPanel: ReactNode;
    earthComponent: ReactNode;
}

export const DashboardLayout = ({
    leftPanel,
    rightPanel,
    bottomPanel,
    earthComponent,
}: DashboardLayoutProps) => {
    return (
        <div className={styles.container}>
            <Header />

            <div className={styles.earthLayer}>{earthComponent}</div>

            <main className={styles.main}>
                <div className={styles.leftPanel}>{leftPanel}</div>

                <div className={styles.centerPanel}>
                    {/* Transparent area for Earth visibility */}
                </div>

                <div className={styles.bottomPanel}>{bottomPanel}</div>

                <div className={styles.rightPanel}>{rightPanel}</div>
            </main>
        </div>
    );
};
