import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { formatCurrency, Investment } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface InvestmentCardProps {
  investment: Investment;
  index: number;
}

const typeColors = {
  CDB: 'from-[#5E1FE7] to-[#6A00F4]',
  CDI: 'from-[#6A00F4] to-[#8900F2]',
  'CrÃ©dito ImobiliÃ¡rio': 'from-[#8900F2] to-[#F20089]',
  'PoupanÃ§a': 'from-[#F20089] to-[#FD0251]',
};

export function InvestmentCard({ investment, index }: InvestmentCardProps) {
  const growth = ((investment.currentValue - investment.initialValue) / investment.initialValue) * 100;
  const profit = investment.currentValue - investment.initialValue;
  const isPositive = growth > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div
            className={cn(
              'inline-flex px-3 py-1 rounded-full text-xs font-medium text-white mb-2',
              `bg-gradient-to-r ${typeColors[investment.type]}`,
            )}
          >
            {investment.type}
          </div>
          <h4 className="font-medium text-card-foreground">{investment.name}</h4>
        </div>
        <div
          className={cn(
            'flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-medium',
            isPositive ? 'bg-income/10 text-income' : 'bg-expense/10 text-expense',
          )}
        >
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {growth.toFixed(2)}%
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Investido</span>
          <span className="font-medium text-card-foreground">
            {formatCurrency(investment.initialValue)}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Valor Atual</span>
          <span className="font-bold text-lg text-card-foreground">
            {formatCurrency(investment.currentValue)}
          </span>
        </div>

        <div className="pt-3 border-t border-border flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Rendimento</span>
          <span className={cn('font-semibold', isPositive ? 'text-income' : 'text-expense')}>
            {isPositive ? '+' : ''}
            {formatCurrency(profit)}
          </span>
        </div>

        <div className="flex justify-between items-center text-xs">
          <span className="text-muted-foreground">Taxa: {investment.rate}% a.a.</span>
          <span className="text-muted-foreground">
            Desde {new Date(investment.startDate).toLocaleDateString('pt-BR')}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
