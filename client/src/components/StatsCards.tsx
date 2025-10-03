import { Card } from "@/components/ui/card";
import { Users, CheckCircle, XCircle } from "lucide-react";

interface StatsCardsProps {
  total: number;
  present: number;
  absent: number;
}

export default function StatsCards({ total, present, absent }: StatsCardsProps) {
  const stats = [
    { label: "Total", value: total, icon: Users, color: "text-chart-1" },
    { label: "Present", value: present, icon: CheckCircle, color: "text-chart-2" },
    { label: "Absent", value: absent, icon: XCircle, color: "text-chart-3" },
  ];

  return (
    <div className="grid grid-cols-3 gap-3" data-testid="stats-cards">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label} className="p-4">
            <div className="flex flex-col items-center text-center">
              <Icon className={`w-6 h-6 mb-2 ${stat.color}`} />
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
