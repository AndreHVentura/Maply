# MAPLY

<div align="center">
  <img src="./frontend/public/maply_banner.png" width="800">
</div>

Sistema de gerenciamento financeiro pessoal para controle de receitas, despesas, cartoes, calendario financeiro, investimentos e financiamentos.

## Produto

O MAPLY ajuda o usuario a planejar o mes, registrar movimentacoes e acompanhar compromissos financeiros. A aplicacao comeca pelo dashboard e organiza a navegacao nas abas:

- Dashboard
- Orcamento
- Movimentacoes
- Calendario
- Investimentos
- Financiamentos
- Configuracao

## Stack

| Camada | Tecnologia |
| --- | --- |
| Frontend | React, TypeScript, Vite, TailwindCSS, shadcn/ui, Recharts |
| Backend | Node.js, TypeScript, Express |
| Relacional | PostgreSQL com Prisma |
| Documento | MongoDB com Mongoose |
| Auth | JWT, refresh token httpOnly, BCrypt |
| Estado remoto | TanStack Query |

## Spec-Driven Development

Este projeto usa SSD como fluxo de trabalho. A especificacao vem antes do codigo e deve orientar tipos, testes e implementacao.

```text
SPEC -> TYPES -> TESTS -> IMPLEMENTATION -> REVIEW
```

- `SPEC`: comportamento esperado, regras de negocio, contratos e fluxos.
- `TYPES`: DTOs, entidades, value objects e interfaces de repositorio.
- `TESTS`: testes criados a partir das regras da spec.
- `IMPLEMENTATION`: codigo de producao seguindo os contratos.
- `REVIEW`: validacao contra Object Calisthenics, regras de dominio e legibilidade.

## Object Calisthenics

Regras adotadas para manter o codigo coeso e facil de evoluir:

- Um nivel de indentacao por funcao sempre que possivel.
- Evitar `else` depois de `return`.
- Encapsular primitivos importantes em value objects, como `Money`, `FinancialDate` e `Installment`.
- Usar colecoes de primeira classe para regras sobre listas, como `TransactionList` e `CreditCardStatement`.
- Evitar cadeias longas de acesso a propriedades.
- Nomes completos e expressivos, sem abreviacoes opacas.
- Componentes, controllers e services pequenos.
- Agrupar parametros em objetos de configuracao quando passarem de cinco campos.
- Preferir metodos com intencao a getters/setters genericos.

## Modulos Funcionais

### Dashboard

Mostra saldo total, ultima entrada, ultimo gasto, gastos por categoria, insights financeiros, ultimas movimentacoes e uso de cartoes nos ultimos meses.

### Orcamento

Permite planejar renda, gastos fixos, gastos extras, reservas/investimentos e limites de cartoes.

### Movimentacoes

Registra entradas e saidas por categoria. Gastos com cartao apontam para um banco/cartao cadastrado.

### Calendario

Mostra recebimentos, pagamentos, faturas e vencimentos. Eventos recorrentes representam salario, contas fixas, faturas e financiamentos.

### Investimentos

Registra aplicacoes, aportes, valor atual, rentabilidade e crescimento patrimonial.

### Financiamentos

Controla contrato, parcelas pagas, parcela corrente, atraso, saldo restante e amortizacoes.

## Fonte Temporaria de Dados

Enquanto o backend nao estiver integrado, a fonte principal e:

```text
frontend/src/data/mockData.ts
```

As paginas devem consumir essa fonte central. Isso evita mocks paralelos e facilita a troca por chamadas HTTP quando a API estiver pronta.

## Estrutura de Pastas

### Frontend

```text
frontend/src/
  components/
    layout/             # AppSidebar, MainLayout
    ui/                 # componentes shadcn/ui
    cards/              # cards do Dashboard
    budget/             # Orcamento
    transactions/       # Movimentacoes
    calendar/           # Calendario
    investments/        # Investimentos
    financing/          # Financiamentos
    shared/             # componentes compartilhados
  pages/                # composicao de rotas/telas
  hooks/                # hooks de UI e dados
  services/             # chamadas HTTP e clientes externos
  domain/               # value objects e regras de dominio no frontend
  types/                # contratos TypeScript compartilhados
  lib/                  # utilitarios e formatadores
  data/                 # mockData temporario
```

### Backend

```text
backend/
  src/
    app.ts
    server.ts
    config/
      env.ts
      postgres.ts
      mongo.ts
    modules/
      auth/
      users/
      dashboard/
      budget/
      transactions/
      calendar/
      investments/
      financings/
    shared/
      domain/
        money.ts
        financial-date.ts
        installment.ts
      http/
        error-handler.ts
        validate-request.ts
      database/
        prisma/
        mongoose/
  prisma/
    schema.prisma
  tests/
```

### Padrao de Cada Modulo Backend

```text
modules/<module-name>/
  specs/                # casos de uso e regras do modulo
  domain/               # entidades, value objects e services puros
  application/          # use cases
  infra/
    postgres/           # repositorios Prisma quando relacional
    mongo/              # schemas/repositorios Mongoose quando documento
  http/
    controller.ts
    routes.ts
    validators.ts
  dto/
```

## Distribuicao dos Bancos

### PostgreSQL

Use PostgreSQL para dados relacionais, consistentes e com integridade forte:

- Usuarios
- Fontes de renda
- Gastos fixos
- Gastos extras planejados
- Cartoes de credito
- Metas de reserva/investimento
- Investimentos
- Financiamentos
- Eventos de calendario

### MongoDB

Use MongoDB para dados documentais, historicos e de alto volume:

- Movimentacoes financeiras realizadas
- Lancamentos de fatura
- Historico de snapshots do dashboard
- Logs de auditoria
- Cache de insights calculados

## Diagrama Entidade-Relacionamento

```mermaid
erDiagram
  USER ||--o{ INCOME_SOURCE : owns
  USER ||--o{ FIXED_EXPENSE : owns
  USER ||--o{ EXTRA_EXPENSE : owns
  USER ||--o{ CREDIT_CARD : owns
  USER ||--o{ BUDGET_GOAL : owns
  USER ||--o{ INVESTMENT : owns
  USER ||--o{ FINANCING : owns
  USER ||--o{ CALENDAR_EVENT : owns
  USER ||--o{ TRANSACTION : records
  CREDIT_CARD ||--o{ TRANSACTION : pays
  FINANCING ||--o{ FINANCING_INSTALLMENT : has

  USER {
    string id PK
    string name
    string email UK
    string passwordHash
    datetime createdAt
    datetime updatedAt
  }

  INCOME_SOURCE {
    string id PK
    string userId FK
    string description
    int valueInCents
    string type
  }

  FIXED_EXPENSE {
    string id PK
    string userId FK
    string description
    int valueInCents
    int dueDayOfMonth
    string category
    boolean paid
  }

  EXTRA_EXPENSE {
    string id PK
    string userId FK
    string description
    int valueInCents
    string date
    string category
    int installmentCurrent
    int installmentTotal
  }

  CREDIT_CARD {
    string id PK
    string userId FK
    string name
    int limitInCents
    int usedInCents
    int targetLimitInCents
    string colorHex
  }

  TRANSACTION {
    string id PK
    string userId FK
    string creditCardId FK
    string description
    int valueInCents
    string date
    string category
    string type
    boolean paid
  }

  BUDGET_GOAL {
    string id PK
    string userId FK
    string name
    string type
    int targetAmountInCents
    int currentAmountInCents
    int monthlyContributionInCents
  }

  INVESTMENT {
    string id PK
    string userId FK
    string name
    string type
    int initialValueInCents
    int currentValueInCents
    string startDate
    float annualRatePercent
  }

  FINANCING {
    string id PK
    string userId FK
    string name
    int totalValueInCents
    int installmentValueInCents
    int totalInstallments
    int paidInstallments
    int currentInstallment
    int remainingValueInCents
    float monthlyInterestRatePercent
    string status
  }

  FINANCING_INSTALLMENT {
    string id PK
    string financingId FK
    int installmentNumber
    int valueInCents
    string dueDate
    string paidAt
    string status
  }

  CALENDAR_EVENT {
    string id PK
    string userId FK
    string description
    string date
    string type
    int valueInCents
    boolean recurring
  }
```

## Endpoints Planejados

| Metodo | Rota | Responsabilidade |
| --- | --- | --- |
| POST | `/auth/register` | Criar conta |
| POST | `/auth/login` | Autenticar usuario |
| POST | `/auth/refresh` | Renovar token |
| GET | `/dashboard/summary` | KPIs e saldo |
| GET | `/dashboard/spending-by-category` | Grafico de categorias |
| GET | `/dashboard/card-usage` | Uso de cartoes |
| GET/POST | `/budget/income-sources` | Fontes de renda |
| GET/POST | `/budget/fixed-expenses` | Gastos fixos |
| GET/POST | `/budget/extra-expenses` | Gastos extras |
| GET/POST | `/budget/credit-cards` | Cartoes |
| GET/POST | `/transactions` | Movimentacoes |
| GET/POST | `/calendar/events` | Eventos financeiros |
| GET/POST | `/investments` | Investimentos |
| POST | `/investments/:id/deposit` | Aporte |
| GET/POST | `/financings` | Financiamentos |
| PATCH | `/financings/:id/pay-installment` | Marcar parcela paga |
| POST | `/financings/:id/amortize` | Registrar amortizacao |

## Regras de Dominio

- Valores monetarios devem ser armazenados em centavos.
- Datas de dominio devem usar `YYYY-MM-DD`.
- Insights do dashboard sao derivados e nao persistidos como fonte oficial.
- Gastos extras parcelados guardam parcela atual e total, por exemplo `1/3`.
- Uso de cartao e calculado pela soma das movimentacoes ligadas ao cartao no periodo.
- O limite disponivel do cartao e `limitInCents - usedInCents`.
- Parcela de financiamento em atraso ocorre quando `dueDate < today` e nao ha pagamento.
- Amortizacao deve reduzir saldo devedor e registrar historico.

## Como Rodar o Frontend

```bash
cd frontend
npm install
npm run dev
```

## Como Validar

```bash
cd frontend
npm run build
npm run test
```
