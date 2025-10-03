import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

interface AttendancePieChartProps {
  present: number;
  absent: number;
}

export default function AttendancePieChart({
  present,
  absent,
}: AttendancePieChartProps) {
  const data = [
    { name: "Present", value: present },
    { name: "Absent", value: absent },
  ];

  const COLORS = ["hsl(var(--chart-2))", "hsl(var(--chart-3))"];

  return (
    <div className="w-full h-64" data-testid="pie-chart">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
