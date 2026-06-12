import { FinancingCard } from '@/components/financing/FinancingCard';
import { financings, formatCurrency } from '@/data/mockData';
import { motion } from 'framer-motion';
import { Building2, TrendingDown, Clock, AlertTriangle } from 'lucide-react';

export default function Financiamentos() {
  const totalDebt = financings.reduce((acc, f) => {
    const remaining = (f.totalInstallments - f.paidInstallments) * f.installmentValue;
    return acc + remaining;
  }, 0);

  const totalMonthly = financings.reduce((acc, f) => acc + f.installmentValue, 0);

  const totalInstallmentsRemaining = financings.reduce((acc, f) => 
    acc + (f.totalInstallments - f.paidInstallments), 0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Financiamentos
        </h1>
        <p className="text-muted-foreground">
          Acompanhe e gerencie seus financiamentos e empréstimos
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-5 shadow-card"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Total de Financiamentos</span>
          </div>
          <p className="text-2xl font-bold text-card-foreground">{financings.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl p-5 shadow-card"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-expense/10 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-expense" />
            </div>
            <span className="text-sm text-muted-foreground">Dívida Total</span>
          </div>
          <p className="text-2xl font-bold text-expense">{formatCurrency(totalDebt)}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl p-5 shadow-card"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-warning" />
            </div>
            <span className="text-sm text-muted-foreground">Parcelas Restantes</span>
          </div>
          <p className="text-2xl font-bold text-warning">{totalInstallmentsRemaining}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-2xl p-5 shadow-card"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-accent" />
            </div>
            <span className="text-sm text-muted-foreground">Mensal Total</span>
          </div>
          <p className="text-2xl font-bold text-accent">{formatCurrency(totalMonthly)}</p>
        </motion.div>
      </div>

      {/* Financing Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {financings.map((financing, index) => (
          <FinancingCard 
            key={financing.id} 
            financing={financing} 
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
