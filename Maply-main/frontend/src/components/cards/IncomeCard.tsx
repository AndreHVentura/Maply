import { motion } from "framer-motion";
import { TrendingUp, Briefcase, Coins, PiggyBank } from "lucide-react";
import { formatCurrency, IncomeSource } from "@/data/mockData";

interface IncomeCardProps {
  sources: IncomeSource[];
}

const iconMap = {
  salary: Briefcase,
  extra: Coins,
  investment: PiggyBank,
};

const labelMap = {
  salary: "Salário",
  extra: "Renda Extra",
  investment: "Investimentos",
};

export function IncomeCard({ sources }: IncomeCardProps) {
  const totalIncome = sources.reduce((acc, source) => acc + source.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="bg-card rounded-2xl p-6 shadow-card h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-income" />
          <h3 className="font-display text-lg font-semibold text-card-foreground">
            Entradas
          </h3>
        </div>
        <div className="px-3 py-1 rounded-full bg-income/10 text-income text-sm font-medium">
          +{formatCurrency(totalIncome)}
        </div>
      </div>

      <div className="space-y-3 flex-1">
        {sources.map((source, index) => {
          const Icon = iconMap[source.type];
          return (
            <motion.div
              key={source.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-xl bg-income/5 border border-income/10"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-income/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-income" />
                </div>
                <div>
                  <p className="font-medium text-card-foreground text-sm">
                    {source.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {labelMap[source.type]}
                  </p>
                </div>
              </div>
              <span className="font-semibold text-income whitespace-nowrap ml-2">
                +{formatCurrency(source.value)}
              </span>
            </motion.div>
          );
        })}

        {/* Placeholder items para manter altura consistente */}
        {sources.length < 3 &&
          Array.from({ length: 3 - sources.length }).map((_, index) => (
            <div
              key={`placeholder-${index}`}
              className="flex items-center justify-between p-3 rounded-xl bg-income/5 border border-income/10 opacity-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-income/10" />
                <div>
                  <div className="h-4 w-24 bg-income/5 rounded" />
                  <div className="h-3 w-16 bg-income/5 rounded mt-1" />
                </div>
              </div>
            </div>
          ))}
      </div>
    </motion.div>
  );
}
