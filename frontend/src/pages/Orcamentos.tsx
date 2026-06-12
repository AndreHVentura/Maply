import { useState } from 'react';
import { IncomeTable } from '@/components/budget/IncomeTable';
import { ExpenseTable } from '@/components/budget/ExpenseTable';
import { CreditCardLimitsCard } from '@/components/budget/CreditCardLimitsCard';
import { BudgetSummaryCard } from '@/components/budget/BudgetSummaryCard';
import { InvestmentGoalsCard, InvestmentGoal } from '@/components/budget/InvestmentGoalsCard';
import {
  incomeSources,
  fixedExpenses,
  extraExpenses,
  creditCards,
  getTotalIncome,
  getTotalFixedExpenses,
  getTotalExtraExpenses,
} from '@/data/mockData';

export default function Orcamentos() {
  const totalIncome = getTotalIncome();
  const totalFixed = getTotalFixedExpenses();
  const totalExtra = getTotalExtraExpenses();
  
  // Mock savings/investments
  const [investmentGoals, setInvestmentGoals] = useState<InvestmentGoal[]>([
    {
      id: '1',
      name: 'Caixinha Nubank',
      type: 'savings',
      targetAmount: 5000,
      currentAmount: 100,
      monthlyContribution: 50,
      color: '#f59e0b',
    },
    {
      id: '2',
      name: 'CDB C6',
      type: 'cdb',
      targetAmount: 5000,
      currentAmount: 100,
      monthlyContribution: 100,
      color: '#3b82f6',
    },
    
  ]);

  const [cards, setCards] = useState(creditCards);
  const [fixed, setFixed] = useState(fixedExpenses);
  const [extra, setExtra] = useState(extraExpenses);

  const totalInvested = investmentGoals.reduce((acc, goal) => acc + goal.currentAmount, 0);

  const handleAddInvestmentGoal = (goal: Omit<InvestmentGoal, 'id'>) => {
    const newGoal = {
      ...goal,
      id: Date.now().toString(),
    };
    setInvestmentGoals([...investmentGoals, newGoal]);
  };

  const handleUpdateInvestmentGoal = (id: string, updates: Partial<InvestmentGoal>) => {
    setInvestmentGoals(goals =>
      goals.map(g => g.id === id ? { ...g, ...updates } : g)
    );
  };

  const handleDeleteInvestmentGoal = (id: string) => {
    setInvestmentGoals(goals => goals.filter(g => g.id !== id));
  };

  const handleAddCard = (card: Omit<CreditCard, 'id'>) => {
    const newCard = {
      ...card,
      id: Date.now().toString(),
    };
    setCards([...cards, newCard]);
  };

  const handleUpdateCard = (id: string, updates: Partial<CreditCard>) => {
    setCards(cards.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const handleDeleteCard = (id: string) => {
    setCards(cards.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Orçamentos
        </h1>
        <p className="text-muted-foreground">
          Gerencie suas fontes de renda e despesas mensais
        </p>
      </div>

      {/* Top Row - Income and Summary */}
      <div className="grid gap-6 lg:grid-cols-2">
        <BudgetSummaryCard 
          totalIncome={totalIncome}
          fixedExpenses={totalFixed}
          extraExpenses={totalExtra}
          savings={totalInvested}
        />
        <IncomeTable sources={incomeSources} />
      </div>

      {/* Investment Goals */}
      <InvestmentGoalsCard
        goals={investmentGoals}
        onAddGoal={handleAddInvestmentGoal}
        onUpdateGoal={handleUpdateInvestmentGoal}
        onDeleteGoal={handleDeleteInvestmentGoal}
      />

      {/* Fixed Expenses - sem vencimento e checkbox */}
      <ExpenseTable 
        title="Gastos Fixos"
        expenses={fixed}
        type="fixed"
      />

      {/* Extra Expenses - sem vencimento e checkbox */}
      <ExpenseTable 
        title="Gastos Extras"
        expenses={extra}
        type="extra"
      />

      {/* Credit Card Limits - com novas funcionalidades */}
      <CreditCardLimitsCard
        cards={cards}
        onAddCard={handleAddCard}
        onUpdateCard={handleUpdateCard}
        onDeleteCard={handleDeleteCard}
      />
    </div>
  );
}