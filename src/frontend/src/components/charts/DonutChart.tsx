import { IncomeBySource } from '../../lib/dashboardInsights';

interface DonutChartProps {
  data: IncomeBySource[];
}

export default function DonutChart({ data }: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.amount, 0);
  
  if (total === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-muted-foreground">
        No data to display
      </div>
    );
  }

  const colors = ['oklch(0.646 0.222 41.116)', 'oklch(0.6 0.118 184.704)'];
  
  let currentAngle = -90;
  const segments = data.map((item, index) => {
    const percentage = (item.amount / total) * 100;
    const angle = (percentage / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = 100 + 80 * Math.cos(startRad);
    const y1 = 100 + 80 * Math.sin(startRad);
    const x2 = 100 + 80 * Math.cos(endRad);
    const y2 = 100 + 80 * Math.sin(endRad);

    const largeArc = angle > 180 ? 1 : 0;

    return {
      path: `M 100 100 L ${x1} ${y1} A 80 80 0 ${largeArc} 1 ${x2} ${y2} Z`,
      color: colors[index % colors.length],
      percentage: percentage.toFixed(1),
      label: item.source,
      amount: item.amount,
    };
  });

  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 200 200" className="w-full max-w-[300px]">
        {segments.map((segment, index) => (
          <path key={index} d={segment.path} fill={segment.color} />
        ))}
        <circle cx="100" cy="100" r="50" fill="oklch(var(--background))" />
      </svg>

      <div className="space-y-2 w-full">
        {segments.map((segment, index) => (
          <div key={index} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: segment.color }}
              />
              <span>{segment.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">
                ₹{segment.amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </span>
              <span className="text-muted-foreground">({segment.percentage}%)</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
