"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { WasteMetric } from "@/types/domain";
import { colorPalette } from "@/lib/design-system/tokens";

interface WasteBreakdownChartProps {
  data: WasteMetric[];
}

const categoryColor: Record<WasteMetric["category"], string> = {
  recyclable: colorPalette.info[500],
  compost: colorPalette.success[500],
  landfill: colorPalette.neutral[400],
};

const categoryLabel: Record<WasteMetric["category"], string> = {
  recyclable: "Recyclable",
  compost: "Compost",
  landfill: "Landfill",
};

export function WasteBreakdownChart({ data }: WasteBreakdownChartProps) {
  const chartData = data.map((d) => ({
    name: categoryLabel[d.category],
    value: d.kilograms,
    color: categoryColor[d.category],
  }));

  return (
    <div className="h-56 w-full" role="img" aria-label="Donut chart of waste breakdown by category, in kilograms">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            outerRadius={80}
            paddingAngle={2}
          >
            {chartData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: "hsl(var(--popover))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 8,
              fontSize: 12,
            }}
            formatter={(value: number, name: string) => [`${value} kg`, name]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
