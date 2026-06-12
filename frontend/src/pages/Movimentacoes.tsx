import { useState } from 'react';
import { TransactionCard } from '@/components/transactions/TransactionCard';
import { fixedExpenses, extraExpenses, fixedCategories, extraCategories } from '@/data/mockData';

// Card expenses mock data
const cardExpenses = [
  { id: '1', description: 'Conjunto terno', bank: 'Bradesco', value: 1087.77, category: 'Roupas' },
  { id: '2', description: 'Ingresso DOFF', bank: 'Bradesco', value: 209.99, category: 'Lazer' },
  { id: '3', description: 'Ingresso CBLOL',bank:'Bradesco',value: 120, category: 'Lazer' },
  { id: '4', description: 'Computador Laysa', bank: 'Nubank', value: 4000, category: 'Eletrônicos' },
];

const cardBanks = ['Nubank', 'Bradesco', 'C6 bank', 'Santander'];

const cardCategories = ['Eletrônicos', 'Educação', 'Alimentação', 'Transporte', 'Assinaturas', 'Lazer','Roupas', 'Outros'];

const allCategories = Array.from(new Set([...fixedCategories, ...extraCategories]));

interface Transaction {
  id: string;
  description: string;
  value: number;
  category: string;
}

export default function Movimentacoes() {
  
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const fixed = fixedExpenses.map(e => ({
      id: e.id,
      description: e.description,
      value: e.value,
      category: e.category,
    }));

    const extra = extraExpenses.map(e => ({
      id: e.id,
      description: e.description,
      value: e.value,
      category: e.category,
    }));

    return [...fixed, ...extra];
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Movimentações
        </h1>
        <p className="text-muted-foreground">
          Registre e gerencie todas as suas movimentações financeiras
        </p>
      </div>

      
      <TransactionCard 
        title="Gastos / Movimentações"
        transactions={transactions}
        categories={allCategories}
        color="expense"
      />

      <TransactionCard 
        title="Gastos com Cartões"
        banks={cardBanks}
        transactions={cardExpenses}
        categories={cardCategories}
        color="primary"
      />
    </div>
  );
}