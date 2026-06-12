import { useState, useMemo } from "react";
import { BalanceCard } from "@/components/cards/BalanceCard";
import { SpendingDonutCard } from "@/components/cards/SpendingDonutCard";
import { RecentTransactionsCard } from "@/components/cards/RecentTransactionsCard";
import { CardUsageChart } from "@/components/cards/CardUsageChart";
import { IncomeCard } from "@/components/cards/IncomeCard";
import { InsightsCard } from "@/components/cards/InsightsCard";
import { PeriodFilter } from "@/components/filters/PeriodFilter";
import {
  incomeSources,
  recentTransactions,
  spendingByCategory,
  cardUsageByMonth,
  fixedExpenses,
  extraExpenses,
} from "@/data/mockData";

const insights = [
  {
  id:"1",
  type:"warning",
  title:"Limite Nubank quase esgotado",
  description:"Você utilizou aproximadamente 92% do limite disponível."
  },
  {
  id:"2",
  type:"warning",
  title:"Parcela do financiamento atrasada",
  description:"A parcela 8/48 do financiamento do veículo encontra-se em atraso."
  },
  {
  id:"3",
  type:"info",
  title:"Cartões comprometidos",
  description:"Bradesco e Nubank possuem alto percentual de utilização."
  },
  {
  id:"4",
  type:"success",
  title:"Investimentos ativos",
  description:"Você mantém aplicações no C6 e na Caixinha Nubank."
  }
];

const months = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export default function Dashboard() {
  const [selectedMonth, setSelectedMonth] = useState(0); // Janeiro
  const [selectedYear, setSelectedYear] = useState(2025);

  // Filter transactions by selected period
  const filteredTransactions = useMemo(() => {
    return recentTransactions.filter((t) => {
      const date = new Date(t.date);
      return (
        date.getMonth() === selectedMonth && date.getFullYear() === selectedYear
      );
    });
  }, [selectedMonth, selectedYear]);

  // Calculate totals based on filtered data
  const totalIncome = useMemo(() => {
    return incomeSources.reduce((acc, source) => acc + source.value, 0);
  }, []);

  const totalFixedExpenses = useMemo(() => {
    return fixedExpenses.reduce((acc, expense) => acc + expense.value, 0);
  }, []);

  const totalExtraExpenses = useMemo(() => {
    return extraExpenses.reduce((acc, expense) => acc + expense.value, 0);
  }, []);

  const balance = totalIncome - totalFixedExpenses - totalExtraExpenses;
  const totalSpending = totalFixedExpenses + totalExtraExpenses;

  const lastIncome = filteredTransactions.find((t) => t.type === "income") || {
    description: "Sem entradas",
    value: 0,
  };

  const lastExpense = filteredTransactions.find(
    (t) => t.type === "expense",
  ) || {
    description: "Sem gastos",
    value: 0,
  };

  return (
    <div className="space-y-6">
      {/* Header with Period Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Visão geral das suas finanças em {months[selectedMonth]} de{" "}
            {selectedYear}
          </p>
        </div>
        <PeriodFilter
          month={selectedMonth}
          year={selectedYear}
          onMonthChange={setSelectedMonth}
          onYearChange={setSelectedYear}
        />
      </div>

      {/* Main Grid - Cards alinhados */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          <div className="h-full">
            <BalanceCard
              balance={balance}
              lastIncome={lastIncome}
              lastExpense={lastExpense}
            />
          </div>
          <div className="h-full">
            <IncomeCard sources={incomeSources} />
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          <div className="h-full">
            <SpendingDonutCard
              data={spendingByCategory}
              totalSpending={totalSpending}
            />
          </div>
          <div className="h-full">
            <RecentTransactionsCard
              transactions={
                filteredTransactions.length > 0
                  ? filteredTransactions
                  : recentTransactions
              }
            />
          </div>
        </div>
      </div>

      {/* Card Usage Chart - Full Width */}
      <CardUsageChart data={cardUsageByMonth} />

      {/* Insights - Full Width */}
      <InsightsCard insights={insights} />
    </div>
  );
}
