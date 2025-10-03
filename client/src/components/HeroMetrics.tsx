import { Card } from "@/components/ui/card";
import { Users, CheckCircle, XCircle, TrendingUp } from "lucide-react";

interface HeroMetricsProps {
  total: number;
  present: number;
  absent: number;
  percentage?: number;
}

export default function HeroMetrics({ total, present, absent, percentage }: HeroMetricsProps) {
  const metrics = [
    { 
      label: "Total Students", 
      value: total, 
      icon: Users, 
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    { 
      label: "Present", 
      value: present, 
      icon: CheckCircle, 
      color: "text-chart-2",
      bgColor: "bg-chart-2/10"
    },
    { 
      label: "Absent", 
      value: absent, 
      icon: XCircle, 
      color: "text-chart-3",
      bgColor: "bg-chart-3/10"
    },
    ...(percentage !== undefined ? [{ 
      label: "Attendance Rate", 
      value: `${percentage}%`, 
      icon: TrendingUp, 
      color: "text-chart-4",
      bgColor: "bg-chart-4/10"
    }] : []),
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.label} className="p-6 hover-elevate transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-12 h-12 rounded-xl ${metric.bgColor} flex items-center justify-center`}>
                <Icon className={`w-6 h-6 ${metric.color}`} />
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground mb-1">{metric.value}</p>
              <p className="text-sm text-muted-foreground">{metric.label}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
