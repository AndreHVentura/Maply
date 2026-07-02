import { useState } from "react";
import { FinancialCalendar } from "@/components/calendar/FinancialCalendar";
import { CalendarAlerts } from "@/components/calendar/CalendarAlerts";
import { RecurringRulesCard } from "@/components/calendar/RecurringRulesCard";
import { buildCalendarEvents, CalendarEventData, CalendarEventType } from "@/data/mockData";

export default function Calendario() {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today);
  const [events, setEvents] = useState<CalendarEvent[]>(() => buildCalendarEvents(today));
  const [recurringRules, setRecurringRules] =
    useState<RecurringRule[]>(mockRecurringRules);

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Calendario Financeiro
        </h1>
        <p className="text-muted-foreground">
          Gerencie seus recebimentos, contas, faturas e vencimentos
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1 space-y-6">
          <CalendarAlerts events={events} />
        </div>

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
            onApplyRule={(rule) => applyRecurringRule(rule, events, setEvents)}
          />
        </div>
      </div>
    </div>
  );
}

export type EventType = CalendarEventType;
export type RecurrencePattern = "monthly" | "yearly";
export type CalendarEvent = CalendarEventData;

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

const mockRecurringRules: RecurringRule[] = [
  {
    id: "salary",
    day: 30,
    type: "income",
    description: "Salario",
    value: 1800,
    color: "#5E1FE7",
    pattern: "monthly",
  },
  {
    id: "bradesco-invoice",
    day: 10,
    type: "invoice",
    description: "Fatura Bradesco",
    value: 287.77,
    color: "#FD0251",
    pattern: "monthly",
  },
  {
    id: "nubank-invoice",
    day: 21,
    type: "invoice",
    description: "Fatura Nubank",
    value: 453.87,
    color: "#6A00F4",
    pattern: "monthly",
  },
  {
    id: "car-financing",
    day: 24,
    type: "expense",
    description: "Financiamento Carro",
    value: 1243.91,
    color: "#FD0251",
    pattern: "monthly",
  },
];

const applyRecurringRule = (
  rule: RecurringRule,
  currentEvents: CalendarEvent[],
  setEvents: (events: CalendarEvent[]) => void,
) => {
  const today = new Date();
  const year = today.getFullYear();
  const eventsToAdd: CalendarEvent[] = [];

  for (let month = 0; month < 12; month++) {
    const eventDate = new Date(year, month, rule.day);
    const exists = currentEvents.some(
      (event) =>
        event.date.toDateString() === eventDate.toDateString() &&
        event.type === rule.type &&
        event.description === rule.description,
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
