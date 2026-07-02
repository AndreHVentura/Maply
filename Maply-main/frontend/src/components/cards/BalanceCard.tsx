import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Wallet } from "lucide-react";
import { formatCurrency } from "@/data/mockData";

interface BalanceCardProps {
  balance: number;
  lastIncome: { description: string; value: number };
  lastExpense: { description: string; value: number };
}

export function BalanceCard({
  balance,
  lastIncome,
  lastExpense,
}: BalanceCardProps) {
  const hasIncome = lastIncome.value > 0;
  const hasExpense = lastExpense.value > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl bg-sidebar p-6 text-primary-foreground shadow-card h-full flex flex-col"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-32 translate-x-32" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24" />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center gap-2 mb-2">
          <Wallet className="w-5 h-5 opacity-80" />
          <span className="text-lg font-medium opacity-80">Saldo Total</span>
        </div>

        <h2 className="text-7xl font-display font-bold tracking-tight mb-6">
          {formatCurrency(balance)}
        </h2>

        <div className="grid grid-cols-2 gap-4 mt-auto">
          {/* Last Income */}
          <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm min-h-[100px] flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                <ArrowUpRight className="w-4 h-4 text-success" />
              </div>
              <span className="text-xs opacity-70">Última entrada</span>
            </div>
            <p className="text-sm font-medium truncate flex-1">
              {hasIncome ? lastIncome.description : "Nenhuma entrada"}
            </p>
            <p
              className={`text-lg font-bold ${hasIncome ? "text-success" : "text-white/50"}`}
            >
              {hasIncome ? `+${formatCurrency(lastIncome.value)}` : "R$ 0,00"}
            </p>
          </div>

          {/* Last Expense */}
          <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm min-h-[100px] flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 rounded-full bg-expense/20 flex items-center justify-center flex-shrink-0">
                <ArrowDownRight className="w-4 h-4 text-expense" />
              </div>
              <span className="text-xs opacity-70">Último gasto</span>
            </div>
            <p className="text-sm font-medium truncate flex-1">
              {hasExpense ? lastExpense.description : "Nenhum gasto"}
            </p>
            <p
              className={`text-lg font-bold ${hasExpense ? "text-expense" : "text-white/50"}`}
            >
              {hasExpense ? `-${formatCurrency(lastExpense.value)}` : "R$ 0,00"}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
