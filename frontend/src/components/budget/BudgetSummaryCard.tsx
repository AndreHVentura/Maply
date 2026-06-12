import { motion } from 'framer-motion';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import { formatCurrency } from '@/data/mockData';

interface BudgetSummaryCardProps {
  totalIncome: number;
  fixedExpenses: number;
  extraExpenses: number;
  savings: number;
}

export function BudgetSummaryCard({ totalIncome, fixedExpenses, extraExpenses, savings }: BudgetSummaryCardProps) {
  const totalExpenses = fixedExpenses + extraExpenses;
  const balance = totalIncome - totalExpenses - savings;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-6 shadow-card"
    >
      <div className="flex items-center gap-2 mb-6">
        <Wallet className="w-5 h-5 text-primary" />
        <h3 className="font-display text-lg font-semibold text-card-foreground">
          Resumo do Orçamento
        </h3>
      </div>

      <div className="space-y-4">
        {/* Total Income */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-income/10">
          <div className="flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-income" />
            <span className="font-medium text-card-foreground">Renda Total</span>
          </div>
          <span className="font-bold text-income">{formatCurrency(totalIncome)}</span>
        </div>

        {/* Fixed Expenses */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-expense/10">
          <div className="flex items-center gap-3">
            <TrendingDown className="w-5 h-5 text-expense" />
            <span className="font-medium text-card-foreground">Gastos Fixos</span>
          </div>
          <span className="font-bold text-expense">-{formatCurrency(fixedExpenses)}</span>
        </div>

        {/* Extra Expenses */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-warning/10">
          <div className="flex items-center gap-3">
            <TrendingDown className="w-5 h-5 text-warning" />
            <span className="font-medium text-card-foreground">Gastos Extras</span>
          </div>
          <span className="font-bold text-warning">-{formatCurrency(extraExpenses)}</span>
        </div>

        {/* Savings */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-primary/10">
          <div className="flex items-center gap-3">
            <PiggyBank className="w-5 h-5 text-primary" />
            <span className="font-medium text-card-foreground">Reserva/Investimentos</span>
          </div>
          <span className="font-bold text-primary">-{formatCurrency(savings)}</span>
        </div>

        {/* Balance */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-muted-foreground">Saldo Disponível</span>
            <span className={`text-2xl font-bold ${balance >= 0 ? 'text-income' : 'text-expense'}`}>
              {formatCurrency(balance)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
