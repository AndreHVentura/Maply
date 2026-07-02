import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TrendingUp, Target, PiggyBank, Wallet } from 'lucide-react';
import { formatCurrency, Investment, getTotalIncome } from '@/data/mockData';

interface InvestmentSummaryProps {
  investments: Investment[];
}

export function InvestmentSummary({ investments }: InvestmentSummaryProps) {
  const totalInvested = investments.reduce((acc, inv) => acc + inv.initialValue, 0);
  const totalCurrent = investments.reduce((acc, inv) => acc + inv.currentValue, 0);
  const totalGrowth = ((totalCurrent - totalInvested) / totalInvested) * 100;
  const monthlyInvestment = 650; // Mock monthly investment
  const salary = getTotalIncome();
  const percentageOfSalary = (monthlyInvestment / salary) * 100;
  
  const annualGoal = 15000;
  const currentProgress = totalCurrent;
  const goalProgress = (currentProgress / annualGoal) * 100;

  const chartData = investments.map(inv => ({
    name: inv.type,
    value: inv.currentValue,
  }));

  const colors = ['#5E1FE7', '#6A00F4', '#8900F2', '#F20089', '#FD0251'];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Overview Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl p-6 shadow-card lg:col-span-2"
      >
        <h3 className="font-display text-lg font-semibold text-card-foreground mb-6">
          Visão Geral dos Investimentos
        </h3>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="p-4 rounded-xl bg-primary/10">
            <div className="flex items-center gap-2 mb-2">
              <Wallet className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Total Investido</span>
            </div>
            <p className="text-2xl font-bold text-card-foreground">
              {formatCurrency(totalInvested)}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-income/10">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-income" />
              <span className="text-sm text-muted-foreground">Valor Atual</span>
            </div>
            <p className="text-2xl font-bold text-income">
              {formatCurrency(totalCurrent)}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-accent/10">
            <div className="flex items-center gap-2 mb-2">
              <PiggyBank className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">% do Salário</span>
            </div>
            <p className="text-2xl font-bold text-accent">
              {percentageOfSalary.toFixed(1)}%
            </p>
          </div>

          <div className="p-4 rounded-xl bg-warning/10">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-warning" />
              <span className="text-sm text-muted-foreground">Meta Anual</span>
            </div>
            <p className="text-2xl font-bold text-warning">
              {goalProgress.toFixed(0)}%
            </p>
          </div>
        </div>
      </motion.div>

      {/* Distribution Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-2xl p-6 shadow-card"
      >
        <h3 className="font-display text-lg font-semibold text-card-foreground mb-4">
          Distribuição
        </h3>

        <div className="flex items-center gap-6">
          <div className="w-40 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {chartData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 space-y-2">
            {investments.map((inv, index) => (
              <div key={inv.id} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: colors[index] }}
                  />
                  <span className="text-sm text-card-foreground">{inv.type}</span>
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {((inv.currentValue / totalCurrent) * 100).toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-2xl p-6 shadow-card"
      >
        <h3 className="font-display text-lg font-semibold text-card-foreground mb-4">
          Insights
        </h3>

        <div className="space-y-3">
          <div className="p-3 rounded-xl bg-income/10 border border-income/20">
            <p className="text-sm text-card-foreground">
              <span className="font-medium text-income">🏆 Melhor rendimento:</span>{' '}
              CDB Banco Inter com 7.6% de crescimento
            </p>
          </div>

          <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
            <p className="text-sm text-card-foreground">
              <span className="font-medium text-primary">💡 Sugestão:</span>{' '}
              Considere aumentar o investimento em CDB para melhor rentabilidade
            </p>
          </div>

          <div className="p-3 rounded-xl bg-warning/10 border border-warning/20">
            <p className="text-sm text-card-foreground">
              <span className="font-medium text-warning">⚠️ Atenção:</span>{' '}
              Poupança tem o menor rendimento. Avalie redistribuir para outras opções
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
