import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar as CalendarIcon,
  Bell,
  DollarSign,
  CreditCard,
  AlertCircle,
} from "lucide-react";
import { FinancialCalendar } from "@/components/calendar/FinancialCalendar";
import { CalendarAlerts } from "@/components/calendar/CalendarAlerts";
import { RecurringRulesCard } from "@/components/calendar/RecurringRulesCard";

export default function Calendario() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents);
  const [recurringRules, setRecurringRules] =
    useState<RecurringRule[]>(mockRecurringRules);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Calendário Financeiro
        </h1>
        <p className="text-muted-foreground">
          Gerencie seus recebimentos, contas e faturas
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Alerts */}
        <div className="lg:col-span-1 space-y-6">
          <CalendarAlerts events={events} />
        </div>

        {/* Right Column - Calendar */}
        <div className="lg:col-span-2 space-y-6">
          <FinancialCalendar
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
            events={events}
            setEvents={setEvents}
            recurringRules={recurringRules}
          />
          <RecurringRulesCard
            rules={recurringRules}
            setRules={setRecurringRules}
            onApplyRule={(rule) => {
              // Aplica a regra a todas as datas futuras
              applyRecurringRule(rule, events, setEvents);
            }}
          />
        </div>
      </div>
    </div>
  );
}

// Tipos e dados mockados
export type EventType = "income" | "expense" | "invoice" | "invoice_close";
export type RecurrencePattern = "monthly" | "yearly";

export interface CalendarEvent {
  id: string;
  date: Date;
  type: EventType;
  description: string;
  value?: number;
  category?: string;
  recurring?: boolean;
  ruleId?: string;
}

export interface RecurringRule {
  id: string;
  day: number;
  type: EventType;
  description: string;
  value?: number;
  category?: string;
  color: string;
  pattern: RecurrencePattern;
}

const mockEvents: CalendarEvent[] = [
  {
    id: "1",
    date: new Date(2025, 0, 30),
    type: "income",
    description: "Salário",
    value: 5500,
    recurring: true,
  },
  {
    id: "2",
    date: new Date(2025, 0, 20),
    type: "expense",
    description: "Fatura Cartão",
    value: 1200,
    recurring: true,
  },
  {
    id: "3",
    date: new Date(2025, 0, 15),
    type: "invoice_close",
    description: "Fechamento Fatura",
    recurring: true,
  },
  {
    id: "4",
    date: new Date(2025, 0, 10),
    type: "expense",
    description: "Aluguel",
    value: 1500,
    recurring: true,
  },
  {
    id: "5",
    date: new Date(2025, 0, 5),
    type: "income",
    description: "Freelance",
    value: 800,
  },
];

const mockRecurringRules: RecurringRule[] = [
  {
    id: "1",
    day: 30,
    type: "income",
    description: "Salário",
    value: 5500,
    color: "#10b981",
    pattern: "monthly",
  },
  {
    id: "2",
    day: 20,
    type: "expense",
    description: "Fatura Cartão",
    value: 1200,
    color: "#ef4444",
    pattern: "monthly",
  },
  {
    id: "3",
    day: 15,
    type: "invoice_close",
    description: "Fechamento Fatura",
    color: "#f59e0b",
    pattern: "monthly",
  },
  {
    id: "4",
    day: 10,
    type: "expense",
    description: "Aluguel",
    value: 1500,
    color: "#ef4444",
    pattern: "monthly",
  },
];

// Função para aplicar regra recorrente
const applyRecurringRule = (
  rule: RecurringRule,
  currentEvents: CalendarEvent[],
  setEvents: (events: CalendarEvent[]) => void,
) => {
  const today = new Date();
  const currentYear = today.getFullYear();
  const eventsToAdd: CalendarEvent[] = [];

  // Gera eventos para os próximos 12 meses
  for (let month = 0; month < 12; month++) {
    const eventDate = new Date(currentYear, month, rule.day);

    // Verifica se já existe um evento para esta data
    const exists = currentEvents.some(
      (e) =>
        e.date.toDateString() === eventDate.toDateString() &&
        e.type === rule.type &&
        e.description === rule.description,
    );

    if (!exists) {
      eventsToAdd.push({
        id: `${rule.id}-${month}`,
        date: eventDate,
        type: rule.type,
        description: rule.description,
        value: rule.value,
        recurring: true,
        ruleId: rule.id,
      });
    }
  }

  setEvents([...currentEvents, ...eventsToAdd]);
};
