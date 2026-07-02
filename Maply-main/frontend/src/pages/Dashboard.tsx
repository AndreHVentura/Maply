import { useMemo, useState } from "react";
import { BalanceCard } from "@/components/cards/BalanceCard";
import { SpendingDonutCard } from "@/components/cards/SpendingDonutCard";
import { RecentTransactionsCard } from "@/components/cards/RecentTransactionsCard";
import { CardUsageChart } from "@/components/cards/CardUsageChart";
import { IncomeCard } from "@/components/cards/IncomeCard";
import { InsightsCard } from "@/components/cards/InsightsCard";
import { PeriodFilter } from "@/components/filters/PeriodFilter";
import {
  cardUsageByMonth,
  extraExpenses,
  fixedExpenses,
  getCurrentMonthYear,
  getDashboardInsights,
  getLatestTransactionByType,
  incomeSources,
  recentTransactions,
  spendingByCategory,
} from "@/data/mockData";

const months = [
  "Janeiro",
  "Fevereiro",
  "Marco",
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
  const currentPeriod = getCurrentMonthYear();
  const [selectedMonth, setSelectedMonth] = useState(currentPeriod.month);
  const [selectedYear, setSelectedYear] = useState(currentPeriod.year);

  const filteredTransactions = useMemo(() => {
    return recentTransactions.filter((transaction) => {
      const date = new Date(transaction.date);
      return date.getMonth() === selectedMonth && date.getFullYear() === selectedYear;
    });
  }, [selectedMonth, selectedYear]);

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
  const visibleTransactions =
    filteredTransactions.length > 0 ? filteredTransactions : recentTransactions;

  const lastIncome =
    filteredTransactions.find((transaction) => transaction.type === "income") ||
    getLatestTransactionByType("income") || {
      description: "Sem entradas",
      value: 0,
    };

  const lastExpense =
    filteredTransactions.find((transaction) => transaction.type === "expense") ||
    getLatestTransactionByType("expense") || {
      description: "Sem gastos",
      value: 0,
    };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Visao geral das suas financas em {months[selectedMonth]} de {selectedYear}
          </p>
        </div>
        <PeriodFilter
          month={selectedMonth}
          year={selectedYear}
          onMonthChange={setSelectedMonth}
          onYearChange={setSelectedYear}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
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

        <div className="flex flex-col gap-6">
          <div className="h-full">
            <SpendingDonutCard
              data={spendingByCategory}
              totalSpending={totalSpending}
            />
          </div>
          <div className="h-full">
            <RecentTransactionsCard transactions={visibleTransactions} />
          </div>
        </div>
      </div>

      <CardUsageChart data={cardUsageByMonth.slice(-5)} />
      <InsightsCard insights={getDashboardInsights()} />
    </div>
  );
}
