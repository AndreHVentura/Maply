# MAPLY

 <div align = center>
   <img src="./frontend/public/maply_banner.png" width="800">
 </div>
<p align="center">
  Sistema de gerenciamento financeiro pessoal para controle de receitas, despesas, cartões, investimentos e financiamentos. 
</p>

# SOBRE O PROJETO
O MAPLY foi desenvolvido para auxiliar usuários no planejamento financeiro pessoal, permitindo acompanhar receitas, despesas, limites de cartões, investimentos, financiamentos e compromissos financeiros futuros.
O sistema oferece uma visão consolidada da situação financeira do usuário através de dashboards, gráficos analíticos e projeções financeiras.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Shadcn/UI](https://img.shields.io/badge/Shadcn_UI-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-FF6384?style=for-the-badge)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)
![VSCode](https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)

![Status](https://img.shields.io/badge/Status-Em_Desenvolvimento-yellow?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge)
![Sprint](https://img.shields.io/badge/Sprint-2-purple?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Architecture](https://img.shields.io/badge/Architecture-SSD-orange?style=for-the-badge)
![Finance](https://img.shields.io/badge/Domain-Finance-success?style=for-the-badge)

---

# TECNOLOGIAS

### Frontend
<p>
  <img src="https://skillicons.dev/icons?i=react,typescript,vite" />
</p>

- React
- TypeScript
- Vite
- TailwindCSS
- TanStack Query
- Recharts
- Shadcn/UI
- Radix UI

### Backend
<p>
  <img src="https://skillicons.dev/icons?i=nodejs,typescript,express,mongodb,postgresql" />
</p>

- Node.js
- Express
- JWT
- BCrypt
- Mongoose
- PostgreSQL
- CORS

### Banco de Dados
<p>
  <img src="https://skillicons.dev/icons?i=mongodb,postgresql" />
</p>

- MongoDB
- PostgreSQL
- Mongoose

### Ferramentas
<p>
  <img src="https://skillicons.dev/icons?i=git,github,figma,vscode" />
</p>

- Git
- GitHub
- Figma
- VS Code

---

# OBJETIVOS

### Planejamento Financeiro
- Organizar receitas
- Planejar orçamento mensal
- Controlar despesas
  
### Controle Financeiro
- Registrar movimentações
- Gerenciar cartões
- Acompanhar vencimentos
  
### Investimentos
- Registrar aplicações
- Monitorar crescimento patrimonial
- Avaliar rentabilidade

### Financiamentos
- Controlar parcelas
- Monitorar saldo devedor
- Simular amortizações

---

# MÓDULOS

## Dashboard
Responsável por consolidar indicadores financeiros.

- Dados necessários da API:

| Método | Rota                                            | Descrição                                 |
|--------|-------------------------------------------------|-------------------------------------------|
| GET    | /dashboard/summary                              | saldo total, última entrada, último gasto |
| GET    | /dashboard/spending-by-category                 | dados do gráfico donut                    |
| GET    | /transactions?month=&year=&limit=5&type=income  | últimas entradas                          |
| GET    | /transactions?month=&year=&limit=5&type=expense | últimos gastos                            |
| GET    | /dashboard/card-usage                           | uso de cartões por mês                    |

- Componentes:

| Componente             | Responsabilidade                                |
|------------------------|-------------------------------------------------|
| BalanceCard            | Saldo total + KPI última entrada + último gasto |
| SpendingDonutCard      | Gráfico donut por categoria + maior origem      |
| RecentTransactionsCard | Tabela de últimas entradas (income)             | 
| RecentExpensesCard     | Tabela de últimos gastos (expense)              |
| CardUsageChart         | Gráfico de linha — uso dos cartões (5 meses)    | 
| InsightsCard           | Alertas e insights automáticos                  | 
| PeriodFilter           | Seletor mês/ano                                 |

### Regras de negócio:
- Insights são gerados dinamicamente
- Aviso se cartão > 80% do teto definido
- Aviso se parcela de financiamento em atraso
- Info se gastos do mês > 90% da renda
- Sucesso se há investimentos ativos

## Orçamento
Responsável pelo planejamento financeiro.

- Dados necessários da API:

| Método | Rota                   | Descrição       |
|--------|------------------------|-----------------|
| GET    | /budget                | resumo completo |
| GET    | /budget/income-sources |                 |
| GET    | /budget/fixed-expenses |                 |
| GET    | /budget/extra-expenses |                 |
| GET    | /budget/credit-cards   |                 |
| GET    | /budget/goals          |                 |

- Componentes:

| Componente           | Responsabilidade                                         |
|----------------------|----------------------------------------------------------|
| BudgetSummaryCard    | Renda total, gastos fixos, gastos extras, reservas       | 
| IncomeTable          | CRUD de fontes de renda (salário, aluguel, extras, etc.) |
| InvestmentGoalsCard  | CRUD de metas de reserva/investimento mensal             | 
| ExpenseTable (fixed) | CRUD de gastos fixos com vencimento e categoria          |
| ExpenseTable (extra) | CRUD de gastos extras com parcelamentos                  | 
| CreditCardLimitsCard | CRUD de cartões com limite, uso e teto personalizado     |

### Regras de negócio:
- BudgetSummaryCard.reservas = soma de BudgetGoal.monthlyContribution
- Gastos fixos com dueDayOfMonth devem validar range 1–31
- Cartão não pode ter targetLimit > limit
- Ao salvar gasto extra com parcelas, valueInCents é o valor por parcela

## Movimentações
Responsável pelo registro financeiro.

- Dados necessários da API:

| Metodo | Rota          | Descrição                                   |
|--------|---------------|---------------------------------------------|
|GET     | /transactions | filtros por período, tipo, categoria, banco |

- Componentes:

| Componente        | Responsabilidade                        |
|-------------------|-----------------------------------------|
| TransactionCard   | CRUD de gastos gerais com drag-and-drop |
| CardTransactions  | CRUD de gastos por cartão de crédito    |
| TransactionFilter | Filtros: período, tipo, categoria       |

### Regras de negócio:
- Gastos com cartão devem referenciar um CreditCard.id existente
- Ao marcar como pago, atualizar CreditCard.usedInCents se for gasto de cartão
- Drag-and-drop é apenas visual (reordenação local) — sem persistência de ordem

## Calendário
Responsável pelo acompanhamento de eventos financeiros.

- Dados necessários da API:

| Metodo | Rota                          |
|--------|-------------------------------|
| GET    | /calendar/events?month=&year= |

- Componentes:

| Componente         | Responsabilidade                                  |
|--------------------|---------------------------------------------------|
| FinancialCalendar  | Grade mensal com marcação de eventos              | 
| CalendarAlerts     | Lista de eventos próximos / em atraso             |
| RecurringRulesCard | CRUD de regras de recorrência (ex: salário dia 5) |

### Regras de negócio:
- Eventos recorrentes são expandidos no frontend a partir das regras
- Gastos fixos com dueDayOfMonth devem aparecer automaticamente no calendário
- Dias com recebimento = destaque verde; dias com pagamento = destaque vermelho

## Investimentos
Responsável pela gestão patrimonial.

- Dados necessários da API:

| Metodo | Rota                     |
|--------|--------------------------|
| GET    | /investments             |
| POST   | /investments/:id/deposit |

- Componentes:

| Componente             | Responsabilidade                           |
|------------------------|--------------------------------------------|
| InvestmentSummary      | Total investido, rendimento, crescimento % |
| EditableInvestmentCard | Card editável por investimento com aporte  |
| AddInvestmentDialog    | Dialog para adicionar novo investimento    |

### Regras de negócio:
- profit = currentValue - initialValue
- growthPercent = (profit / initialValue) * 100
- Rendimento projetado usa fórmula de juros compostos: FV = PV × (1 + r)^t
- Ao fazer aporte: currentValue += depositAmount, initialValue não muda

## Financiamentos
Responsável pelo acompanhamento de dívidas.

- Dados necessários da API:

| Metodo | Rota                            |
|--------|---------------------------------|
| GET    | /financings                     |
| POST   | /financings/:id/amortize        |
| PATCH  | /financings/:id/pay-installment |

- Componentes:

| Componente    | Responsabilidade                                               |
|---------------|----------------------------------------------------------------|
| FinancingCard | Painel completo de um financiamento com parcelas e amortização |

- Campos calculados pelo frontend (a partir dos dados da API):

| Campo                 | Fórmula                                               |
|-----------------------|-------------------------------------------------------|
| remainingInstallments | totalInstallments - paidInstallments                  |
| remainingValue        | remainingInstallments × installmentValue (aproximado) |
| percentPaid           | (paidInstallments / totalInstallments) × 100          |
| delayDays             | Math.max(0, daysDiff(today, expectedDueDate))         |

### Regras de negócio:
- Status delayed se delayDays > 0
- Status critical se delayDays > 30
- Amortização reduz remainingInstallments ou o valor da parcela (usuário escolhe a modalidade)

## Configurações

Funcionalidades:
- Editar nome, email e senha
- Preferência de moeda e locale
- Tema (claro/escuro)
- Exportar dados (JSON/CSV)
- Excluir conta

---

# REGRAS DE NEGOCÍO

## R001
Valores monetários são sempre armazenados em centavos (inteiros) no banco e nos tipos internos. A conversão para reais ocorre apenas na camada de apresentação via.
```
Money.toReais()
```

## R002
Datas são armazenadas como strings no banco (sem horário).
```
YYYY-MM-DD
```
Para evitar 
 ```
 Date objects
```
no domínio para não ter problemas de timezone. 

## R003
Saldo do Dashboard
```
totalIncome - totalFixedExpenses - totalExtraExpenses - totalGoalsContribution
```

## R004
Uso de cartão no gráfico = soma das transações do tipo
```
expense
```
vinculadas a cada cartão no período selecionado.

## R005
Insights automáticos são sempre recalculados — nunca persistidos. São derivados do estado atual dos dados.

## R006
Parcelas de gastos extras criam **N** transações individuais no banco, uma para cada parcela, com datas mensais sequenciais a partir da data de compra.

## R007
Financiamento em atraso é determinado pela data atual vs. a data esperada da parcela corrente calculada como:
```
startDate + currentInstallment meses
```
---

# OBJECT CALISTHENICS

## Regra 1 — Um nível de indentação por método/função
```typescript
// ❌ Proibido
function calcularSaldo(transacoes: Transaction[]) {
  let total = 0;
  for (const t of transacoes) {
    if (t.type === 'income') {
      total += t.value;
    } else {
      if (t.paid) {
        total -= t.value;
      }
    }
  }
  return total;
}

// ✅ Correto — extraia métodos
const somarEntradas = (ts: Transaction[]) =>
  ts.filter(isIncome).reduce((acc, t) => acc + t.value, 0);

const somarSaidasPagas = (ts: Transaction[]) =>
  ts.filter(isPaidExpense).reduce((acc, t) => acc + t.value, 0);

const calcularSaldo = (ts: Transaction[]) =>
  somarEntradas(ts) - somarSaidasPagas(ts);
```

## Regra 2 — Não usar else após return
```typescript
// ❌ Proibido
function getStatusLabel(status: string): string {
  if (status === 'paid') {
    return 'Pago';
  } else if (status === 'delayed') {
    return 'Atrasado';
  } else {
    return 'Pendente';
  }
}

// ✅ Correto — early return ou lookup map
const STATUS_LABELS: Record<string, string> = {
  paid: 'Pago',
  delayed: 'Atrasado',
  pending: 'Pendente',
};

const getStatusLabel = (status: string): string =>
  STATUS_LABELS[status] ?? 'Desconhecido';
```

## Regra 3 — Encapsular primitivos (Value Objects)
```typescript
// ❌ Proibido — primitivos expostos diretamente
interface Transaction {
  value: number;         // R$ sem semântica
  date: string;          // formato desconhecido
}

// ✅ Correto — Value Objects com validação interna
class Money {
  private constructor(private readonly cents: number) {}

  static of(reais: number): Money {
    if (reais < 0) throw new Error('Valor não pode ser negativo');
    return new Money(Math.round(reais * 100));
  }

  toReais(): number { return this.cents / 100; }
  format(): string {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
      .format(this.toReais());
  }
  add(other: Money): Money { return new Money(this.cents + other.cents); }
  subtract(other: Money): Money { return new Money(this.cents - other.cents); }
}

class FinancialDate {
  private constructor(private readonly date: Date) {}

  static fromISO(iso: string): FinancialDate {
    const d = new Date(iso);
    if (isNaN(d.getTime())) throw new Error(`Data inválida: ${iso}`);
    return new FinancialDate(d);
  }

  toISO(): string { return this.date.toISOString().split('T')[0]; }
  isBefore(other: FinancialDate): boolean { return this.date < other.date; }
  monthYear(): string {
    return this.date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  }
}
```

## Regra 4 — Coleções em classes de primeira classe (First-Class Collections)
```typescript
// ❌ Proibido — arrays avulsos com lógica espalhada
const transactions: Transaction[] = [];
const total = transactions.reduce((a, t) => a + t.value, 0);

// ✅ Correto — classe encapsula a coleção e sua lógica
class TransactionList {
  private constructor(private readonly items: ReadonlyArray<Transaction>) {}

  static of(items: Transaction[]): TransactionList {
    return new TransactionList([...items]);
  }

  static empty(): TransactionList {
    return new TransactionList([]);
  }

  filterByType(type: TransactionType): TransactionList {
    return TransactionList.of(this.items.filter(t => t.type === type));
  }

  filterByMonth(month: number, year: number): TransactionList {
    return TransactionList.of(
      this.items.filter(t => {
        const d = new Date(t.date);
        return d.getMonth() === month && d.getFullYear() === year;
      })
    );
  }

  totalValue(): Money {
    return this.items.reduce(
      (acc, t) => acc.add(Money.of(t.value)),
      Money.of(0)
    );
  }

  toArray(): ReadonlyArray<Transaction> { return this.items; }
  count(): number { return this.items.length; }
}
```

## Regra 5 — Um ponto por linha
```typescript
// ❌ Proibido
const label = user.profile.address.city.toUpperCase();

// ✅ Correto — delegue com métodos expressivos
const label = user.cityLabel();  // User encapsula o caminho

// Em React, evite prop drilling profundo:
// ❌ <Card value={data.budget.income.sources[0].value} />
// ✅ Use hooks ou context para passar dados já processados
```

## Regra 6 — Não abreviar nomes
```typescript
// ❌ Proibido
const calc = (v: number) => v * 0.1;
const t = transactions.filter(x => x.tp === 'i');

// ✅ Correto
const calcularImpostoSimples = (valor: number) => valor * 0.1;
const transacoesDeEntrada = transactions.filter(t => t.type === 'income');
```

## Regra 7 — Manter classes pequenas
- Componentes React: máximo 150 linhas. Extrair subcomponentes se ultrapassar.
- Services (backend): máximo 100 linhas por método público.
- Controllers: apenas orquestração — sem lógica de negócio.
- Value Objects: uma responsabilidade por classe.

## Regra 8 — Máximo 2 atributos de instância

Aplicada como: máximo 5 props por componente e máximo 5 parâmetros por função. Se precisar de mais, agrupar em objeto de configuração com tipo nomeado:
```typescript
// ❌ Proibido
function criarRelatorio(userId, mes, ano, incluirFixos, incluirExtras, formatoBR) { ... }

// ✅ Correto
interface RelatorioConfig {
  userId: string;
  periodo: MonthYear;
  incluirFixos: boolean;
  incluirExtras: boolean;
  locale: Locale;
}
function criarRelatorio(config: RelatorioConfig) { ... }
```

## Regra 9 — Sem getters/setters; use métodos com intenção
```typescript
// ❌ Proibido
card.setUsed(card.getUsed() + amount);

// ✅ Correto — método expressa intenção
card.registrarUso(Money.of(amount));
card.estaProximoDoTeto(): boolean { ... }
card.percentualUtilizado(): number { ... }
```
---

# FLUXOS

## Financeiro
```
Receita → Orçamento → Movimentações → Cartões → Investimentos → Relatórios
```
## JWT
```
Login  →  Access Token (15min) + Refresh Token (7d, httpOnly cookie)
Request → Header: Authorization: Bearer <access_token>
Expirou → POST /auth/refresh (usa cookie) → novo access token
Logout  → DELETE /auth/logout (invalida refresh token)
```
---

# ARQUITETURA DAS PASTAS

```
frontend/src/
├── components/
│   ├── layout/           # AppSidebar, MainLayout
│   ├── ui/               # Shadcn primitivos (não editar)
│   ├── cards/            # Dashboard cards
│   ├── budget/           # Módulo Orçamentos
│   ├── transactions/     # Módulo Movimentações
│   ├── calendar/         # Módulo Calendário
│   ├── investments/      # Módulo Investimentos
│   ├── financing/        # Módulo Financiamentos
│   └── shared/           # Componentes reutilizáveis entre módulos
├── domain/               # ★ NOVO — Value Objects e entidades do front
│   ├── money.ts
│   ├── financial-date.ts
│   ├── transaction-list.ts
│   └── index.ts
├── hooks/
│   ├── use-mobile.tsx
│   ├── use-toast.ts
│   ├── use-dashboard.ts  # ★ NOVO
│   ├── use-budget.ts     # ★ NOVO
│   └── use-transactions.ts # ★ NOVO
├── services/             # ★ NOVO — chamadas HTTP (TanStack Query)
│   ├── api-client.ts
│   ├── transaction.service.ts
│   ├── budget.service.ts
│   ├── investment.service.ts
│   └── financing.service.ts
├── types/                # ★ NOVO — contratos TypeScript centralizados
│   ├── transaction.types.ts
│   ├── budget.types.ts
│   ├── investment.types.ts
│   ├── financing.types.ts
│   └── index.ts
├── pages/                # Existente — apenas composição
├── lib/
│   ├── utils.ts
│   └── formatters.ts     # ★ NOVO — formatCurrency e helpers
└── data/
    └── mockData.ts       # Temporário — remover ao integrar com API
```

```
backend/
├── src/
│   ├── domain/           # ★ Value Objects e entidades de negócio
│   │   ├── money.ts
│   │   ├── financial-date.ts
│   │   ├── transaction.entity.ts
│   │   ├── budget.entity.ts
│   │   ├── investment.entity.ts
│   │   └── financing.entity.ts
│   ├── repositories/
│   │   ├── interfaces/   # contratos (ITransactionRepository, etc.)
│   │   ├── postgres/     # implementações Prisma
│   │   └── mongo/        # implementações Mongoose
│   ├── services/
│   │   ├── transaction.service.ts
│   │   ├── budget.service.ts
│   │   ├── dashboard.service.ts
│   │   ├── investment.service.ts
│   │   ├── financing.service.ts
│   │   └── auth.service.ts
│   ├── controllers/
│   │   ├── transaction.controller.ts
│   │   ├── budget.controller.ts
│   │   ├── dashboard.controller.ts
│   │   ├── investment.controller.ts
│   │   ├── financing.controller.ts
│   │   └── auth.controller.ts
│   ├── routes/
│   │   └── index.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── validate.middleware.ts
│   │   └── error.middleware.ts
│   ├── types/
│   │   └── index.ts
│   └── app.ts
├── prisma/
│   └── schema.prisma
└── package.json
```
---

# STACK

| Camada      | Tecnologia                                  |
|-------------|---------------------------------------------| 
| Frontend    | React 18 + TypeScript + Vite + TailwindCSSUI|
| Library     | Shadcn/UI + Radix UI + Recharts             |
| Backend     | Node.js + Express + TypeScript              |
| Auth        | JWT + BCrypt                                |
| DB Relac.   | PostgreSQL (usuários, auth, orçamentos)     |
| DB Doc.     | MongoDB (movimentações, histórico, logs)    |
| ORM/ODM     | Prisma (PG) + Mongoose (Mongo)              |
| HTTP Client | TanStack Query (React Query v5)             |

```
SPEC → TYPES → TESTS → IMPLEMENTATION → REVIEW
```
- SPEC: Escrever a especificação do comportamento antes do código (este documento).
- TYPES: Definir os contratos TypeScript (interfaces, enums, value objects).
- TESTS: Escrever testes unitários e de integração a partir dos tipos.
- IMPLEMENTATION: Implementar até os testes passarem.
- REVIEW: Revisar contra as regras de Object Calisthenics.

---

# IMPORTS
```
// Ordem dos imports (eslint-plugin-import):
// 1. React e bibliotecas externas
// 2. Componentes da aplicação (@/components)
// 3. Hooks (@/hooks)
// 4. Services (@/services)
// 5. Types (@/types)
// 6. Utils/helpers (@/lib, @/utils)
// 7. Assets
```

---

# ENDPOINTS POR RECURSO

### Auth

| Método | Rota                | Descrição               |
|--------|---------------------|-------------------------|
| POST   | /auth/registerCriar | conta                   |
| POST   | /auth/login         | Gerar JWT               | 
| POST   | /auth/refresh       | Renovar token           | 
| DELETE | /auth/logout        | Invalidar refresh token |

### Dashboard

| Método | Rota                            | Descrição                |
|--------|---------------------------------|--------------------------|
| GET    | /dashboard/summary              | Saldo, KPIs, insights    |
| GET    | /dashboard/spending-by-category | Dados para gráfico donut |
| GET    | /dashboard/card-usage           | Uso de cartões por mês   |

### Transações

| Método | Rota                            | Descrição                        |
|--------|---------------------------------|----------------------------------|
| GET    | /transactions                   | Listar (filtros: mes, ano, tipo) |
| POST   | /transactions                   | Criar transação                  |
| PUT    | /transactions/:id               | Editar                           |
| DELETE | /transactions/:id               | Remover                          |
| PATCH  | /transactions/:id/pay           | Marcar como pago                 |

### Orçamentos

| Método | Rota                            | Descrição             |
|--------|---------------------------------|-----------------------|
| GET    | /budget                         | Resumo do orçamento   |
| GET    | /budget/income-sources          | Fontes de renda       |
| POST   | /budget/income-sources          | Adicionar fonte       |
| PUT    | /budget/income-sources/:id      | Editar fonte          |
| DELETE | /budget/income-sources/:id      | Remover fonte         |
| GET    | /budget/fixed-expenses          | Gastos fixos          |
| POST   | /budget/fixed-expenses          | Adicionar gasto fixo  |
| PUT    | /budget/fixed-expenses/:id      | Editar                |
| DELETE | /budget/fixed-expenses/:id      | Remover               |
| GET    | /budget/extra-expenses          | Gastos extras         |
| POST   | /budget/extra-expenses          | Adicionar gasto extra |
| PUT    | /budget/extra-expenses/:id      | Editar                |
| DELETE | /budget/extra-expenses/:id      | Remover               |
| GET    | /budget/credit-cards            | Cartões               |
| POST   | /budget/credit-cards            | Adicionar cartão      |
| PUT    | /budget/credit-cards/:id        | Editar cartão         |
| DELETE | /budget/credit-cards/:id        | Remover cartão        |
| GET    | /budget/goals                   | Metas de reserva      |
| POST   | /budget/goals                   | Adicionar meta        |
| PUT    | /budget/goals/:id               | Editar meta           |
| DELETE | /budget/goals/:id               | Remover meta          |

### Investimentos

| Método | Rota                     | Descrição            |
|--------|--------------------------|----------------------|
| GET    | /investments             | Listar investimentos |
| POST   | /investments             | Adicionar            |
| PUT    | /investments/:id         | Editar               |
| DELETE | /investments/:id         | Remover              |
| POST   | /investments/:id/deposit | Aportar valor        |

### Financiamentos

| Método | Rota                            | Descrição                |
|--------|---------------------------------|--------------------------|
| GET    | /financings                     | Listar financiamentos    |
| POST   | /financings                     | Adicionar                |
| PUT    | /financings/:id                 | Editar                   |
| DELETE | /financings/:id                 | Remover                  |
| POST   | /financings/:id/amortize        | Registrar amortização    |
| PATCH  | /financings/:id/pay-installment | Marcar parcela como paga |

### Calendário

| Método | Rota                 | Descrição             |
|--------|----------------------|-----------------------|
| GET    | /calendar/events     | Listar eventos do mês |
| POST   | /calendar/events     | Criar evento          |
| PUT    | /calendar/events/:id | Editar evento         |
| DELETE | /calendar/events/:id | Remover evento        |

---

# BANCO DE DADOS

## PostgreSQL
- PostgreSQL (Prisma)
- Usuários e autenticação
- Fontes de renda
- Gastos fixos e extras
- Cartões de crédito
- Investimentos
- Financiamentos
- Eventos de calendário

## MongoDB
- MongoDB (Mongoose)
- Transações (movimentações)
- Histórico de orçamentos
- Logs de acesso
- Cache de cálculos

## Schema Prisma
```typescript
// prisma/schema.prisma

model User {
  id           String        @id @default(cuid())
  email        String        @unique
  passwordHash String
  name         String
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt

  incomeSources  IncomeSource[]
  fixedExpenses  FixedExpense[]
  extraExpenses  ExtraExpense[]
  creditCards    CreditCard[]
  budgetGoals    BudgetGoal[]
  investments    Investment[]
  financings     Financing[]
  calendarEvents CalendarEvent[]
}

model IncomeSource {
  id          String          @id @default(cuid())
  userId      String
  user        User            @relation(fields: [userId], references: [id], onDelete: Cascade)
  description String
  valueInCents Int
  type        IncomeSourceType
  createdAt   DateTime        @default(now())
  updatedAt   DateTime        @updatedAt
}

model FixedExpense {
  id            String   @id @default(cuid())
  userId        String
  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  description   String
  valueInCents  Int
  dueDayOfMonth Int
  category      String
  paid          Boolean  @default(false)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model CreditCard {
  id                 String   @id @default(cuid())
  userId             String
  user               User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  name               String
  bankName           String
  limitInCents       Int
  usedInCents        Int      @default(0)
  targetLimitInCents Int
  colorHex           String
  createdAt          DateTime @default(now())
  updatedAt          DateTime @updatedAt
}

model Investment {
  id                 String         @id @default(cuid())
  userId             String
  user               User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  name               String
  type               InvestmentType
  initialValueInCents   Int
  currentValueInCents   Int
  startDate          DateTime
  annualRatePercent  Float
  createdAt          DateTime       @default(now())
  updatedAt          DateTime       @updatedAt
}

model Financing {
  id                       String          @id @default(cuid())
  userId                   String
  user                     User            @relation(fields: [userId], references: [id], onDelete: Cascade)
  name                     String
  totalValueInCents        Int
  installmentValueInCents  Int
  totalInstallments        Int
  paidInstallments         Int             @default(0)
  startDate                DateTime
  monthlyInterestRatePercent Float
  cetMonthlyPercent        Float
  cetYearlyPercent         Float
  status                   FinancingStatus @default(CURRENT)
  amortizedInCents         Int             @default(0)
  createdAt                DateTime        @default(now())
  updatedAt                DateTime        @updatedAt
}
```

## Schema Mongoose
```typescript
// repositories/mongo/transaction.schema.ts

const transactionSchema = new Schema({
  userId:      { type: String, required: true, index: true },
  description: { type: String, required: true },
  valueInCents:{ type: Number, required: true, min: 0 },
  date:        { type: String, required: true },           // YYYY-MM-DD
  category:    { type: String, required: true },
  type:        { type: String, enum: ['income', 'expense'], required: true },
  bankId:      { type: String },
  paid:        { type: Boolean, default: false },
  installment: {
    current: Number,
    total:   Number,
  },
}, { timestamps: true });

transactionSchema.index({ userId: 1, date: 1 });
transactionSchema.index({ userId: 1, type: 1 });
```

---

# DOMÍNIO E CONTRATOS DE TIPOS

## Enums globais

```typescript
// types/enums.ts

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

export enum ExpenseKind {
  FIXED = 'fixed',
  EXTRA = 'extra',
}

export enum IncomeSourceType {
  SALARY = 'salary',
  EXTRA = 'extra',
  INVESTMENT = 'investment',
}

export enum InvestmentType {
  CDB = 'CDB',
  CDI = 'CDI',
  REAL_ESTATE_CREDIT = 'Crédito Imobiliário',
  SAVINGS = 'Poupança',
}

export enum FinancingStatus {
  CURRENT = 'current',
  DELAYED = 'delayed',
  PAID = 'paid',
}

export enum CalendarEventType {
  INCOME = 'income',
  PAYMENT = 'payment',
  REMINDER = 'reminder',
}
```

## Interfaces de domínio

```typescript
// types/transaction.types.ts

export interface Transaction {
  id: string;
  userId: string;
  description: string;
  valueInCents: number;        // sempre em centavos internamente
  date: string;                // ISO: YYYY-MM-DD
  category: TransactionCategory;
  type: TransactionType;
  bankId?: string;
  paid: boolean;
  installmentInfo?: InstallmentInfo;
  createdAt: string;
  updatedAt: string;
}

export interface InstallmentInfo {
  current: number;
  total: number;
}

export type TransactionCategory =
  | 'Alimentação'
  | 'Assinaturas'
  | 'Eletrônicos'
  | 'Financiamento'
  | 'Gastos Pessoais'
  | 'Internet'
  | 'Lazer'
  | 'Mensalidades'
  | 'Moradia'
  | 'Parcelamentos'
  | 'Roupas'
  | 'Saúde e Bem-estar'
  | 'Seguros'
  | 'Supermercado'
  | 'Transporte'
  | 'Outros';

// types/budget.types.ts

export interface IncomeSource {
  id: string;
  userId: string;
  description: string;
  valueInCents: number;
  type: IncomeSourceType;
}

export interface FixedExpense {
  id: string;
  userId: string;
  description: string;
  valueInCents: number;
  dueDayOfMonth: number;        // 1–31
  category: TransactionCategory;
  paid: boolean;
}

export interface ExtraExpense {
  id: string;
  userId: string;
  description: string;
  valueInCents: number;
  date: string;
  category: TransactionCategory;
  paid: boolean;
  installmentInfo?: InstallmentInfo;
}

export interface CreditCard {
  id: string;
  userId: string;
  name: string;
  bankName: string;
  limitInCents: number;
  usedInCents: number;
  targetLimitInCents: number;
  colorHex: string;
}

export interface BudgetGoal {
  id: string;
  userId: string;
  name: string;
  type: 'savings' | 'cdb' | 'investment' | 'emergency';
  targetAmountInCents: number;
  currentAmountInCents: number;
  monthlyContributionInCents: number;
  colorHex: string;
}

// types/investment.types.ts

export interface Investment {
  id: string;
  userId: string;
  name: string;
  type: InvestmentType;
  initialValueInCents: number;
  currentValueInCents: number;
  startDate: string;
  annualRatePercent: number;
}

// types/financing.types.ts

export interface Financing {
  id: string;
  userId: string;
  name: string;
  totalValueInCents: number;
  installmentValueInCents: number;
  totalInstallments: number;
  paidInstallments: number;
  startDate: string;
  monthlyInterestRatePercent: number;
  cetMonthlyPercent: number;
  cetYearlyPercent: number;
  status: FinancingStatus;
  amortizedInCents: number;
}

// types/calendar.types.ts

export interface CalendarEvent {
  id: string;
  userId: string;
  title: string;
  date: string;
  type: CalendarEventType;
  valueInCents?: number;
  recurrence?: RecurrenceRule;
}

export interface RecurrenceRule {
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  interval: number;
  endDate?: string;
}
```
---

# ROADMAP

### Fase 1
- Dashboard
- Orçamento
- Movimentações

### Fase 2
- Cartões
- Calendário

### Fase 3
- Investimentos
- Financiamentos

### Fase 4
- API
- Banco de Dados

### Fase 5
- Inteligência Artificial
- Insights Avançados

---

# SSD - FONTE DE VERDADE DOS DADOS

Este projeto utiliza como fonte principal de dados:
```
src/data/mockData.ts
```
Todos os componentes devem consumir seus dados a partir desta estrutura.
Qualquer nova funcionalidade deve atualizar o estado global e refletir automaticamente nos módulos:
```
Dashboard
Orçamento
Movimentações
Calendário
Investimentos
Financiamentos
```
Essa última seção ("Fonte de Verdade dos Dados") é algo que eu incluiria obrigatoriamente porque ela ajuda muito quando você for pedir para uma IA corrigir bugs ou implementar funcionalidades no Maply. 
Ela deixa explícito de onde os dados vêm e evita que a IA crie estados paralelos ou mocks desnecessários.


