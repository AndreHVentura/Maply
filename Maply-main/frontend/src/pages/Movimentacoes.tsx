import { useState } from 'react';
import { TransactionCard } from '@/components/transactions/TransactionCard';
import {
  cardBanks,
  cardExpenses,
  extraCategories,
  extraExpenses,
  fixedCategories,
  fixedExpenses,
} from '@/data/mockData';

const cardCategories = [
  'Eletronicos',
  'Educacao',
  'Alimentacao',
  'Transporte',
  'Assinaturas',
  'Lazer',
  'Roupas',
  'Gastos Pessoais',
  'Outros',
];

const allCategories = Array.from(new Set([...fixedCategories, ...extraCategories]));

interface Transaction {
  id: string;
  description: string;
  value: number;
  category: string;
}

export default function Movimentacoes() {
  const [transactions] = useState<Transaction[]>(() => {
    const fixed = fixedExpenses.map((expense) => ({
      id: expense.id,
      description: expense.description,
      value: expense.value,
      category: expense.category,
    }));

    const extra = extraExpenses.map((expense) => ({
      id: expense.id,
      description: expense.description,
      value: expense.value,
      category: expense.category,
    }));

    return [...fixed, ...extra];
  });

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Movimentacoes
        </h1>
        <p className="text-muted-foreground">
          Registre e gerencie todas as suas movimentacoes financeiras
        </p>
      </div>

      <TransactionCard
        title="Gastos / Movimentacoes"
        transactions={transactions}
        categories={allCategories}
        color="expense"
      />

      <TransactionCard
        title="Gastos com Cartoes"
        banks={cardBanks}
        transactions={cardExpenses}
        categories={cardCategories}
        color="primary"
      />
    </div>
  );
}
