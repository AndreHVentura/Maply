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
- Componentes
- Saldo Total
- Última Receita
- Última Despesa
- Gastos por Categoria
- Insights Financeiros
- Últimas Movimentações
- Uso dos Cartões

## Orçamento
Responsável pelo planejamento financeiro.
- Componentes
- Resumo do Orçamento
- Fontes de Renda
- Investimentos e Reservas
- Gastos Fixos
- Gastos Extras
- Limite dos Cartões
  
## Movimentações
Responsável pelo registro financeiro.
- Componentes
- Receitas
- Despesas
- Compras Parceladas
- Compras em Cartões

## Calendário
Responsável pelo acompanhamento de eventos financeiros.
- Componentes
- Recebimentos
- Vencimentos
- Parcelas
- Contas Fixas

## Investimentos
Responsável pela gestão patrimonial.
- Componentes
- Carteira
- Rentabilidade
- Histórico
- Evolução

## Financiamentos
Responsável pelo acompanhamento de dívidas.
- Componentes
- Parcelas
- Saldo Devedor
- Amortização
- Histórico de Pagamentos

---

# REGRAS DE NEGOCÍO

## R001
O Dashboard deve exibir automaticamente o mês e ano atual.
Exemplo:
```
Junho/2026

```

## R002
O gráfico de uso dos cartões deve utilizar dados reais cadastrados.

## R003
O gráfico de gastos por categoria deve exibir todas as categorias existentes.
Incluindo:
```
Parcelamentos

```

## R004
O orçamento deve calcular automaticamente:
- Receita Total
- Gastos Fixos
- Gastos Extras
- Investimentos
- Saldo Projetado

## R005
O limite disponível do cartão deve ser calculado por:
```typescript
availableLimit =
card.limit -
card.currentUsage

```

## R006
Gastos parcelados devem armazenar:
```typescript
parcel:
"1/3"
"8/10"
"12/24"

```

## R007
O calendário deve gerar eventos automaticamente a partir de:
- Contas Fixas
- Parcelamentos
- Financiamentos
- Recebimentos
  
## R008
Financiamentos devem calcular:
- Parcelas Pagas
- Parcelas Restantes
- Valor Pago
- Saldo Devedor
- Percentual Quitado

---

# FLUXO FINANCEIRO
```
Receita
↓
Orçamento
↓
Movimentações
↓
Cartões
↓
Investimentos
↓
Relatórios

```
---

# ARQUITETURA DAS PASTAS

```react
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

```node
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

# ENTIDADES

## User
```
interface User {
  id: string;
  name: string;
  email: string;
}
```

## Transaction
```
interface Transaction {
  id: string;

  description: string;

  amount: number;

  category: string;

  type:
    | "INCOME"
    | "EXPENSE";

  date: Date;
}
```

## CreditCard
```
interface CreditCard {
  id: string;

  bank: string;

  limit: number;

  currentUsage: number;

  usageTarget: number;
}
```

## Investment
```
interface Investment {
  id: string;

  name: string;

  investedAmount: number;

  currentValue: number;

  profitability: number;
}
```

## Financing
```
interface Financing {
  id: string;

  asset: string;

  totalInstallments: number;

  paidInstallments: number;

  installmentValue: number;

  remainingBalance: number;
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


