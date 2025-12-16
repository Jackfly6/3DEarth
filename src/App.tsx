import { DashboardLayout } from "./components/Layout";
import { Earth3D } from "./components/Earth";
import { ChartCard } from "./components/ChartCard";
import { MileageChart } from "./components/Charts/MileageChart";
import { HandoverRateChart } from "./components/Charts/HandoverRateChart";
import { OperationEfficiencyChart } from "./components/Charts/OperationEfficiencyChart";
import { FaultAnalysisChart } from "./components/Charts/FaultAnalysisChart";
import { CarTypePieChart } from "./components/Charts/CarTypePieChart";

function App() {
    return (
        <DashboardLayout
            earthComponent={<Earth3D />}
            leftPanel={
                <>
                    <ChartCard title="行驶里程和累计箱量" style={{ flex: 1.2 }}>
                        <MileageChart />
                    </ChartCard>

                    <ChartCard title="接管率" style={{ flex: 1 }}>
                        <HandoverRateChart />
                    </ChartCard>
                </>
            }
            rightPanel={
                <>
                    <ChartCard title="作业时间和作业效率" style={{ flex: 0.8 }}>
                        <OperationEfficiencyChart />
                    </ChartCard>

                    <ChartCard title="故障分类占比" style={{ flex: 1.2 }}>
                        <FaultAnalysisChart />
                    </ChartCard>
                </>
            }
            bottomPanel={
                <ChartCard
                    title="车型占比"
                    style={{ height: "100%", minHeight: "200px" }}
                >
                    <CarTypePieChart />
                </ChartCard>
            }
        />
    );
}

export default App;
