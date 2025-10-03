import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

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

  const total = present + absent;

  if (total === 0) {
    return (
      <div className="w-full h-64 flex items-center justify-center">
        <p className="text-muted-foreground text-sm">No data to display</p>
      </div>
    );
  }

  return (
    <div className="w-full h-64" data-testid="pie-chart">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            animationBegin={0}
            animationDuration={800}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              color: "hsl(var(--foreground))"
            }}
          />
          <Legend 
            wrapperStyle={{
              paddingTop: "20px"
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
