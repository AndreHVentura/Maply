import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  ChevronLeft,
  ChevronRight,
  DollarSign,
  CreditCard,
  AlertCircle,
  Calendar as CalendarIcon,
  Plus,
  X,
} from "lucide-react";
import { CalendarEvent, EventType, RecurringRule } from "@/pages/Calendario";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface FinancialCalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
  events: CalendarEvent[];
  setEvents: (events: CalendarEvent[]) => void;
  recurringRules: RecurringRule[];
}

const eventColors = {
  income: "bg-income",
  expense: "bg-expense",
  invoice: "bg-primary",
  invoice_close: "bg-accent",
};

const eventIconColors = {
  income: "text-income",
  expense: "text-expense",
  invoice: "text-primary",
  invoice_close: "text-accent",
};

const eventLabels = {
  income: "Recebimento",
  expense: "Pagamento",
  invoice: "Fatura",
  invoice_close: "Fechamento Fatura",
};

export function FinancialCalendar({
  selectedDate,
  onDateSelect,
  events,
  setEvents,
  recurringRules,
}: FinancialCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showEventModal, setShowEventModal] = useState(false);
  const [modalDate, setModalDate] = useState<Date | null>(null);
  const [newEvent, setNewEvent] = useState({
    type: "expense" as EventType,
    description: "",
    value: "",
    category: "",
  });

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 0 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const getEventsForDay = (day: Date) => {
    return events.filter((event) => isSameDay(event.date, day));
  };

  const handleDayClick = (day: Date) => {
    setModalDate(day);
    setShowEventModal(true);
  };

  const handleAddEvent = () => {
    if (modalDate && newEvent.description) {
      const event: CalendarEvent = {
        id: Date.now().toString(),
        date: modalDate,
        type: newEvent.type,
        description: newEvent.description,
        value: newEvent.value ? parseFloat(newEvent.value) : undefined,
      };
      setEvents([...events, event]);
      setShowEventModal(false);
      setNewEvent({
        type: "expense",
        description: "",
        value: "",
        category: "",
      });
    }
  };

  const handleApplyRecurringRule = (day: number, rule: RecurringRule) => {
    const eventDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      day,
    );

    const event: CalendarEvent = {
      id: `${rule.id}-${Date.now()}`,
      date: eventDate,
      type: rule.type,
      description: rule.description,
      value: rule.value,
      recurring: true,
      ruleId: rule.id,
    };

    setEvents([...events, event]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-6 shadow-card"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-xl font-semibold text-card-foreground">
          {format(currentMonth, "MMMM yyyy", { locale: ptBR })}
        </h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={prevMonth}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={nextMonth}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-income" />
          <span className="text-muted-foreground">Recebimento</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-expense" />
          <span className="text-muted-foreground">Pagamento</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-muted-foreground">Fatura</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-accent" />
          <span className="text-muted-foreground">Fechamento</span>
        </div>
      </div>

      {/* Week days */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"].map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const dayEvents = getEventsForDay(day);
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isSelected = isSameDay(day, selectedDate);

          return (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleDayClick(day)}
              className={`
                min-h-[100px] p-2 rounded-lg border-2 transition-all
                ${isCurrentMonth ? "bg-card" : "bg-muted/30"}
                ${isSelected ? "border-primary" : "border-transparent hover:border-primary/50"}
                flex flex-col items-start gap-1
              `}
            >
              <span
                className={`
                text-sm font-medium mb-1
                ${isCurrentMonth ? "text-card-foreground" : "text-muted-foreground"}
              `}
              >
                {format(day, "d")}
              </span>

              {/* Event indicators */}
              <div className="w-full space-y-1">
                {dayEvents.slice(0, 3).map((event) => (
                  <div
                    key={event.id}
                    className={`
                      w-full text-left text-xs p-1 rounded
                      ${eventColors[event.type]} bg-opacity-20
                      flex items-center gap-1
                    `}
                  >
                    {event.type === "income" && (
                      <DollarSign className={`w-3 h-3 ${eventIconColors.income}`} />
                    )}
                    {event.type === "expense" && (
                      <CreditCard className={`w-3 h-3 ${eventIconColors.expense}`} />
                    )}
                    {event.type === "invoice" && (
                      <CreditCard className={`w-3 h-3 ${eventIconColors.invoice}`} />
                    )}
                    {event.type === "invoice_close" && (
                      <AlertCircle className={`w-3 h-3 ${eventIconColors.invoice_close}`} />
                    )}
                    <span className="truncate flex-1">{event.description}</span>
                    {event.value && (
                      <span className="font-medium">
                        {event.type === "income" ? "+" : "-"}R$ {event.value}
                      </span>
                    )}
                  </div>
                ))}
                {dayEvents.length > 3 && (
                  <div className="text-xs text-muted-foreground">
                    +{dayEvents.length - 3} eventos
                  </div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Modal para adicionar evento */}
      <AnimatePresence>
        {showEventModal && modalDate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setShowEventModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-card rounded-2xl p-6 max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-card-foreground">
                  Adicionar evento para{" "}
                  {format(modalDate, "dd 'de' MMMM", { locale: ptBR })}
                </h3>
                <button onClick={() => setShowEventModal(false)}>
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Tipo</Label>
                  <RadioGroup
                    value={newEvent.type}
                    onValueChange={(value: EventType) =>
                      setNewEvent({ ...newEvent, type: value })
                    }
                    className="flex gap-4 mt-2"
                  >
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="income" id="income" />
                      <Label htmlFor="income" className="text-income">
                        Recebimento
                      </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="expense" id="expense" />
                      <Label htmlFor="expense" className="text-expense">
                        Pagamento
                      </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="invoice_close" id="close" />
                      <Label htmlFor="close" className="text-accent">
                        Fechamento
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label htmlFor="description">Descrição</Label>
                  <Input
                    id="description"
                    value={newEvent.description}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, description: e.target.value })
                    }
                    placeholder="Ex: Salário, Aluguel, Fatura..."
                  />
                </div>

                <div>
                  <Label htmlFor="value">Valor (opcional)</Label>
                  <Input
                    id="value"
                    type="number"
                    value={newEvent.value}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, value: e.target.value })
                    }
                    placeholder="R$ 0,00"
                  />
                </div>

                {/* Sugestões de regras recorrentes */}
                {recurringRules.filter(
                  (rule) => rule.day === modalDate.getDate(),
                ).length > 0 && (
                  <div>
                    <Label className="mb-2 block">
                      Aplicar regra recorrente:
                    </Label>
                    <div className="space-y-2">
                      {recurringRules
                        .filter((rule) => rule.day === modalDate.getDate())
                        .map((rule) => (
                          <Button
                            key={rule.id}
                            variant="outline"
                            className="w-full justify-start gap-2"
                            onClick={() => {
                              handleApplyRecurringRule(
                                modalDate.getDate(),
                                rule,
                              );
                              setShowEventModal(false);
                            }}
                          >
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: rule.color }}
                            />
                            <span>{rule.description}</span>
                            {rule.value && (
                              <span className="ml-auto text-muted-foreground">
                                R$ {rule.value}
                              </span>
                            )}
                          </Button>
                        ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1" onClick={handleAddEvent}>
                    Adicionar
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowEventModal(false)}
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
