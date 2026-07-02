import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { formatCurrency } from "@/data/mockData";

interface SpendingDonutCardProps {
  data: Array<{ name: string; value: number; color: string }>;
  totalSpending: number;
}

export function SpendingDonutCard({
  data,
  totalSpending,
}: SpendingDonutCardProps) {
  const topCategory = data.reduce((prev, current) =>
    prev.value > current.value ? prev : current,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-card rounded-2xl p-6 shadow-card h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold text-card-foreground">
          Gastos por Categoria
        </h3>
        <span className="text-sm text-muted-foreground">Este mês</span>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-center gap-6">
          {/* Donut Chart */}
          <div className="relative w-40 h-40 flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.75rem",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs text-muted-foreground">Total</span>
              <span className="text-sm font-bold text-card-foreground">
                {formatCurrency(totalSpending)}
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex-1 space-y-2">
            {data.slice(0, 7).map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-card-foreground truncate">
                    {item.name}
                  </span>
                </div>
                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap ml-2">
                  {formatCurrency(item.value)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Category Alert */}
        <div className="mt-4 p-3 rounded-xl bg-warning/10 border border-warning/20">
          <p className="text-sm text-card-foreground">
            <span className="font-medium text-warning">
              ⚠️ {topCategory.name}
            </span>{" "}
            é sua maior categoria de gastos, representando{" "}
            <span className="font-bold">
              {((topCategory.value / totalSpending) * 100).toFixed(1)}%
            </span>{" "}
            do total.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
