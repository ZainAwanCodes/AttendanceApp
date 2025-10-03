import AttendancePieChart from "../AttendancePieChart";

export default function AttendancePieChartExample() {
  return (
    <div className="p-6">
      <AttendancePieChart present={45} absent={15} />
    </div>
  );
}
