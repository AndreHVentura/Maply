// Mock data for MAPLY financial application

export interface Transaction {
  id: string;
  description: string;
  value: number;
  date: string;
  category: string;
  type: 'income' | 'expense';
  paid?: boolean;
  dueDate?: string;
}

export interface IncomeSource {
  id: string;
  description: string;
  value: number;
  type: 'salary' | 'extra' | 'investment';
}

export interface FixedExpense {
  id: string;
  description: string;
  value: number;
  dueDate: string;
  category: string;
  paid: boolean;
}

export interface ExtraExpense {
  id: string;
  description: string;
  value: number;
  date: string;
  category: string;
  paid: boolean;
  installments?: string;
}

export interface CreditCard {
  id: string;
  name: string;
  limit: number;
  used: number;
  targetLimit: number;
  color: string;
}

export interface Investment {
  id: string;
  name: string;
  type: 'CDB' | 'CDI' | 'Crédito Imobiliário' | 'Poupança';
  initialValue: number;
  currentValue: number;
  startDate: string;
  rate: number;
}

export interface Financing {
  id: string;
  name: string;
  totalValue: number;
  installmentValue: number;
  totalInstallments: number;
  paidInstallments: number;
  remainingInstallments: number;
  remainingValue: number;
  interestRate: number;
  cetMonthly: number;
  cetYearly: number;
  currentInstallment: number;
  status: 'current' | 'delayed' | 'paid';
  amortized: number;
  startDate: string;
}

// Income Sources
export const incomeSources: IncomeSource[] = [
  { id: '1', description: 'Salário', value: 1800, type: 'salary' },
  { id: '2', description: 'Aluguel Carro', value: 1200, type: 'extra' },
  { id: '3', description: 'Vale alimentação', value: 720, type: 'extra' },
  { id: '4', description: 'Vale transporte', value: 280, type: 'extra' },
];

// Fixed Expenses
export const fixedExpenses: FixedExpense[] = [
  { id: '1', description: 'Academia', value: 93.53, dueDate: '01', category: 'Saúde e Bem-estar', paid: true },
  { id: '2', description: 'Internet Vivo', value: 110.99, dueDate: '10', category: 'Internet', paid: false },
  { id: '3', description: 'Seguro Carro', value: 145.30, dueDate: '10', category: 'Seguros', paid: false },
  { id: '4', description: 'Fatura Bradesco', value: 287.77, dueDate: '10', category: 'Parcelamentos', paid: false },
  { id: '5', description: 'Plano TIM', value: 109.89, dueDate: '20', category: 'Assinaturas', paid: false },
  { id: '6', description: 'Fatura Nubank', value: 453.87, dueDate: '21', category: 'Parcelamentos', paid: false },
  { id: '7', description: 'Financiamento Carro', value: 1243.91, dueDate: '24', category: 'Financiamento', paid: false },
  { id: '8', description: 'Audible', value: 19.90, dueDate: '29', category: 'Assinaturas', paid: true },
];

// Extra Expenses
export const extraExpenses: ExtraExpense[] = [
  { id: '1', description: 'Ingresso DOFF', value: 120, date: '2026-06-30', category: 'Lazer', paid: true, installments: '1/3' },
  { id: '2', description: 'Ingresso CBLOL', value: 60, date: '2026-05-05', category: 'Lazer', paid: true, installments: '1/3' },
  { id: '3', description: 'Computador Laysa', value: 400, date: '2026-06-15', category: 'Eletrônicos', paid: true, installments: '8/10' },
  { id: '4', description: 'Terno novo', value: 187.77, date: '2026-06-05', category: 'Roupas', paid: true, installments: '1/10' },
];

// Credit Cards
export const creditCards: CreditCard[] = [
  { id: '1', name: 'Bradesco', limit: 2401, used: 2342.66, targetLimit: 240, color: '#ef0000' },
  { id: '2', name: 'Caju', limit: 720, used: 570, targetLimit: 420, color: '#ff7300' },
  { id: '3', name: 'C6 bank', limit: 1000, used: 0, targetLimit: 300, color: '#000000' },
  { id: '4', name: 'Nubank', limit: 4900, used: 4487.72, targetLimit: 412.28, color: '#8B5CF6' },
  { id: '5', name: 'Santander', limit: 321, used: 33.25, targetLimit: 150, color: '#8b0202' },
];

// Investments
export const investments: Investment[] = [
  { id: '1', name: 'CDB Banco C6', type: 'CDB', initialValue: 100, currentValue: 100, startDate: '2026-07-01', rate: 13.5 },
  { id: '2', name: 'Caixinha Nubank', type: 'Poupança', initialValue: 100, currentValue: 100, startDate: '2026-07-01', rate: 11.65 },
];

// Financings
export const financings: Financing[] = [
  { 
    id: '1', 
    name: 'Financiamento Carro', 
    totalValue:32714.20,
    installmentValue:1243.91,
    totalInstallments:48,
    paidInstallments:7,
    interestRate:2.79,
    cetMonthly:3.85,
    cetYearly:58.34,
    currentInstallment:8,
    startDate:'2025-11-24',
    status:'delayed',
    amortized:0,
    remainingInstallments:41,
    remainingValue:5100.04,
  },
];

// Recent Transactions (for dashboard)
export const recentTransactions: Transaction[] = [
  { id: '1', description: 'Salário Junho', value: 1800, date: '2026-06-30', category: 'Salário', type: 'income' },
  { id: '2', description: 'Alimentação', value: 720, date: '2026-06-30', category: 'Alimentação', type: 'income' },
  { id: '3', description: 'Ingresso DOFF', value: 120, date: '2026-06-30', category: 'Lazer', type: 'expense' },
  { id: '4', description: 'Aluguel carro', value: 660, date: '2026-06-04', category: 'Renda Extra', type: 'income' },
  { id: '5', description: 'Ingresso CBLOL', value: 60, date: '2026-05-05', category: 'Lazer', type: 'expense' },
  { id: '6', description: 'Computador Laysa', value: 400, date: '2026-06-05', category: 'Eletrônicos', type: 'expense' },
  { id: '7', description: 'Academia', value: 93.53, date: '2026-06-01', category: 'Saúde e Bem-estar', type: 'expense' },
  { id: '8', description: 'Terno novo', value: 1087.77, date: '2026-06-05', category: 'Roupas', type: 'expense' },
  { id: '9', description: 'Transporte', value: 280, date: '2026-06-30', category: 'Transporte', type: 'income' },
  { id: '10', description: 'Consulta médica', value: 90, date: '2026-05-28', category: 'Saúde e Bem-estar', type: 'expense' },
];

// Spending by Category (for donut chart)
export const spendingByCategory = [
  { name: 'Financiamento', value: 1243.91, color: '#3B82F6' },
  { name: 'Alimentação', value: 570, color: '#10B981' },
  { name: 'Transporte', value: 277.20, color: '#F59E0B' },
  { name: 'Assinaturas', value: 479.61, color: '#8B5CF6' },
  { name: 'Lazer', value: 180, color: '#06B6D4' },
  { name: 'Parcelamentos', value: 929.41, color: '#EF4444' },
];

// Card Usage by Month (for line chart)
export const cardUsageByMonth = [
  { month: 'Jan', Bradesco: 33, Caju: 620, c6: 0, Nubank: 2277.92, Santander: 184.71 },
  { month: 'Fev', Bradesco: 66, Caju: 640, c6: 0, Nubank: 3325.19, Santander: 212.19 },
  { month: 'Mar', Bradesco: 99, Caju: 720, c6: 0, Nubank: 596.43, Santander: 184.71 },
  { month: 'Abr', Bradesco: 413.70, Caju: 680, c6: 50, Nubank: 542.17, Santander: 184.71 },
  { month: 'Mai', Bradesco: 774.04, Caju: 700, c6: 100, Nubank: 173.72, Santander: 33.25 },
  { month: 'Jun', Bradesco: 603.88, Caju: 570, c6: 100, Nubank: 683.23, Santander: 33.25 },
];

// Helper functions
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const formatPercentage = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

export const getTotalIncome = (): number => {
  return incomeSources.reduce((acc, source) => acc + source.value, 0);
};

export const getTotalFixedExpenses = (): number => {
  return fixedExpenses.reduce((acc, expense) => acc + expense.value, 0);
};

export const getTotalExtraExpenses = (): number => {
  return extraExpenses.reduce((acc, expense) => acc + expense.value, 0);
};

export const getTotalBalance = (): number => {
  return getTotalIncome() - getTotalFixedExpenses() - getTotalExtraExpenses();
};

export const getTotalInvestments = (): number => {
  return investments.reduce((acc, inv) => acc + inv.currentValue, 0);
};

export const getTotalInvestedInitially = (): number => {
  return investments.reduce((acc, inv) => acc + inv.initialValue, 0);
};

export const getInvestmentGrowth = (): number => {
  const initial = getTotalInvestedInitially();
  const current = getTotalInvestments();
  return ((current - initial) / initial) * 100;
};

// Fixed expense categories
export const fixedCategories = [
  'Alimentação',
  'Assinaturas',
  'Financiamento',
  'Gastos Pessoais',
  'Internet',
  'Lazer',
  'Mensalidades',
  'Moradia',
  'Parcelamentos',
  'Seguros',
  'Supermercado',
  'Saúde e Bem-estar',
  'Transporte',
  'Roupas',
  'Outros',
];

// Extra expense categories
export const extraCategories = [
  'Alimentação',
  'Lazer',
  'Gastos Pessoais',
  'Roupas',
  'Outros',
  'Eletrônicos',
];

export const cardBanks = [
  'Nubank', 
  'Santander', 
  'C6 bank',
  'Bradesco',
  'Itaú',
  'Banco do Brasil',
  'Inter',
  'Caju',
];