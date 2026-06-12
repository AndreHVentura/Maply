import { motion } from "framer-motion";
import { format, differenceInDays, isAfter, isBefore, addDays } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Bell,
  AlertTriangle,
  Calendar,
  DollarSign,
  CreditCard,
  Clock,
  ArrowRight,
} from "lucide-react";
import { CalendarEvent } from "@/pages/Calendario";
import { cn } from "@/lib/utils";

interface CalendarAlertsProps {
  events: CalendarEvent[];
}

export function CalendarAlerts({ events }: CalendarAlertsProps) {
  const today = new Date();

  // Eventos próximos (próximos 7 dias)
  const upcomingEvents = events
    .filter((event) => {
      const daysDiff = differenceInDays(event.date, today);
      return daysDiff >= 0 && daysDiff <= 7;
    })
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  // Eventos atrasados
  const overdueEvents = events
    .filter((event) => {
      return isBefore(event.date, today) && event.type === "expense";
    })
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  // Próximo recebimento
  const nextIncome = events
    .filter((event) => event.type === "income" && isAfter(event.date, today))
    .sort((a, b) => a.date.getTime() - b.date.getTime())[0];

  // Próximo pagamento
  const nextExpense = events
    .filter((event) => event.type === "expense" && isAfter(event.date, today))
    .sort((a, b) => a.date.getTime() - b.date.getTime())[0];

  const getAlertColor = (days: number) => {
    if (days === 0) return "bg-red-500";
    if (days <= 2) return "bg-orange-500";
    return "bg-yellow-500";
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-4"
    >
      {/* Próximos eventos */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-card rounded-2xl p-6 shadow-card border-l-4 border-primary"
      >
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-primary" />
          <h3 className="font-display text-lg font-semibold text-card-foreground">
            Próximos Eventos
          </h3>
        </div>

        {upcomingEvents.length > 0 ? (
          <div className="space-y-3">
            {upcomingEvents.map((event) => {
              const daysUntil = differenceInDays(event.date, today);
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "p-3 rounded-xl",
                    daysUntil === 0 ? "bg-red-500/10" : "bg-secondary/50",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div
                        className={cn(
                          "w-2 h-2 mt-2 rounded-full",
                          getAlertColor(daysUntil),
                        )}
                      />
                      <div>
                        <p className="font-medium text-card-foreground">
                          {event.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {format(event.date, "dd 'de' MMMM", { locale: ptBR })}
                        </p>
                        {event.value && (
                          <p
                            className={cn(
                              "text-sm font-medium mt-1",
                              event.type === "income"
                                ? "text-green-500"
                                : "text-red-500",
                            )}
                          >
                            {event.type === "income" ? "+" : "-"}R${" "}
                            {event.value}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <span
                        className={cn(
                          "text-xs font-medium px-2 py-1 rounded-full",
                          daysUntil === 0
                            ? "bg-red-500 text-white"
                            : daysUntil === 1
                              ? "bg-orange-500 text-white"
                              : "bg-yellow-500 text-white",
                        )}
                      >
                        {daysUntil === 0
                          ? "Hoje"
                          : `${daysUntil} dia${daysUntil > 1 ? "s" : ""}`}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-4">
            Nenhum evento nos próximos 7 dias
          </p>
        )}
      </motion.div>

      {/* Eventos atrasados */}
      {overdueEvents.length > 0 && (
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-card rounded-2xl p-6 shadow-card border-l-4 border-red-500"
        >
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h3 className="font-display text-lg font-semibold text-card-foreground">
              Pagamentos Atrasados
            </h3>
          </div>

          <div className="space-y-3">
            {overdueEvents.slice(0, 3).map((event) => {
              const daysLate = Math.abs(differenceInDays(event.date, today));
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-xl bg-red-500/10"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-card-foreground">
                        {event.description}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Venceu em {format(event.date, "dd/MM")}
                      </p>
                      {event.value && (
                        <p className="text-sm font-medium text-red-500 mt-1">
                          -R$ {event.value}
                        </p>
                      )}
                    </div>
                    <span className="text-xs font-medium bg-red-500 text-white px-2 py-1 rounded-full">
                      {daysLate} dia{daysLate > 1 ? "s" : ""}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Próximos recebimentos e pagamentos */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-card rounded-2xl p-6 shadow-card"
      >
        <h3 className="font-display text-lg font-semibold text-card-foreground mb-4">
          Próximos Movimentos
        </h3>

        <div className="space-y-4">
          {nextIncome && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-green-500/10">
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-sm font-medium text-card-foreground">
                    Próximo Recebimento
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {nextIncome.description}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-green-500">
                  +R$ {nextIncome.value}
                </p>
                <p className="text-xs text-muted-foreground">
                  {differenceInDays(nextIncome.date, today)} dias
                </p>
              </div>
            </div>
          )}

          {nextExpense && (
            <div className="flex items-center justify-between p-3 rounded-xl bg-red-500/10">
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-red-500" />
                <div>
                  <p className="text-sm font-medium text-card-foreground">
                    Próximo Pagamento
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {nextExpense.description}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-red-500">
                  -R$ {nextExpense.value}
                </p>
                <p className="text-xs text-muted-foreground">
                  {differenceInDays(nextExpense.date, today)} dias
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Calendário rápido */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-card rounded-2xl p-6 shadow-card"
      >
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="font-display text-lg font-semibold text-card-foreground">
            Hoje é {format(today, "dd 'de' MMMM", { locale: ptBR })}
          </h3>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2">
          {["D", "S", "T", "Q", "Q", "S", "S"].map((day) => (
            <span key={day} className="text-muted-foreground font-medium">
              {day}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {Array.from({ length: 35 }, (_, i) => {
            const day = i - 2; // Ajuste simples para exemplo
            const isToday = day === today.getDate();
            const hasEvent = events.some(
              (e) =>
                e.date.getDate() === day &&
                e.date.getMonth() === today.getMonth(),
            );

            return (
              <div
                key={i}
                className={cn(
                  "w-8 h-8 flex items-center justify-center rounded-full text-sm",
                  isToday && "bg-primary text-primary-foreground font-bold",
                  hasEvent && !isToday && "bg-primary/20 text-card-foreground",
                )}
              >
                {day > 0 && day <= 31 ? day : ""}
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
