import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { formatCurrency, Transaction } from "@/data/mockData";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

interface RecentTransactionsCardProps {
  transactions: Transaction[];
}

export function RecentTransactionsCard({
  transactions,
}: RecentTransactionsCardProps) {
  const expenses = transactions.filter((t) => t.type === "expense").slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-card rounded-2xl p-6 shadow-card h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold text-card-foreground">
          Últimos Gastos
        </h3>
        <button className="text-sm text-primary hover:underline">
          Ver todos
        </button>
      </div>

      <div className="space-y-3 flex-1">
        {expenses.length > 0 ? (
          expenses.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 rounded-full bg-expense/10 flex items-center justify-center flex-shrink-0">
                  <ArrowDownRight className="w-5 h-5 text-expense" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-card-foreground text-sm truncate">
                    {transaction.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {format(parseISO(transaction.date), "dd 'de' MMM", {
                      locale: ptBR,
                    })}{" "}
                    • {transaction.category}
                  </p>
                </div>
              </div>
              <span className="font-semibold text-expense whitespace-nowrap ml-2">
                -{formatCurrency(transaction.value)}
              </span>
            </motion.div>
          ))
        ) : (
          // Mensagem quando não há gastos
          <div className="flex items-center justify-center h-32 text-muted-foreground">
            Nenhum gasto registrado neste período
          </div>
        )}

        {/* Placeholder items para manter altura consistente quando há poucos gastos */}
        {expenses.length > 0 &&
          expenses.length < 3 &&
          Array.from({ length: 3 - expenses.length }).map((_, index) => (
            <div
              key={`placeholder-${index}`}
              className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 opacity-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-expense/10" />
                <div>
                  <div className="h-4 w-32 bg-secondary rounded" />
                  <div className="h-3 w-24 bg-secondary rounded mt-1" />
                </div>
              </div>
            </div>
          ))}
      </div>
    </motion.div>
  );
}
