import { motion } from "framer-motion";
import {
  Building2,
  Check,
  Calculator,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from "lucide-react";
import { formatCurrency, Financing } from "@/data/mockData";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface FinancingCardProps {
  financing: Financing;
  index: number;
}

// Função para calcular dias de atraso
const getDelayDays = (dueDate: string): number => {
  const today = new Date();
  const due = new Date(dueDate);
  const diffTime = today.getTime() - due.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
};

// Função para determinar o status da parcela
const getInstallmentStatus = (
  installmentNumber: number,
  dueDate: string,
  paidInstallments: number[],
) => {
  if (paidInstallments.includes(installmentNumber)) {
    return "paid";
  }

  const delayDays = getDelayDays(dueDate);
  if (delayDays > 0) {
    if (delayDays > 30) {
      return "critical"; // Muito atrasado (>30 dias)
    }
    return "delayed"; // Atrasado (1-30 dias)
  }

  return "pending"; // A vencer
};

// Cores e estilos baseados no status
const getStatusStyles = (status: string) => {
  switch (status) {
    case "paid":
      return "bg-primary text-primary-foreground font-medium";
    case "delayed":
      return "bg-warning/20 text-warning-foreground border border-warning/50 font-medium";
    case "critical":
      return "bg-expense/20 text-expense-foreground border border-expense/50 font-medium animate-pulse";
    default:
      return "bg-secondary hover:bg-secondary/80 text-secondary-foreground";
  }
};

export function FinancingCard({ financing, index }: FinancingCardProps) {
  const [paidInstallments, setPaidInstallments] = useState<number[]>(
    Array.from({ length: financing.paidInstallments }, (_, i) => i + 1),
  );
  const [amortized, setAmortized] = useState(financing.amortized);
  const [showInstallments, setShowInstallments] = useState(false);
  const [delayedCount, setDelayedCount] = useState(0);
  const [criticalCount, setCriticalCount] = useState(0);
  const totalInstallments = financing.totalInstallments;
  const paidCount = paidInstallments.length;
  const progress = (paidCount / totalInstallments) * 100;
  const remainingInstallments = totalInstallments - paidCount;
  const paidValue = paidCount * financing.installmentValue;
  const remainingValue = remainingInstallments * financing.installmentValue;

  // Calcula o total pago considerando amortização e parcelas pagas
  const totalWithInterest = totalInstallments * financing.installmentValue;
  const totalInterest = totalWithInterest - financing.totalValue + amortized;

  // Gerar datas de vencimento para cada parcela (exemplo)
  const getDueDateForInstallment = (installmentNumber: number): string => {
    // Aqui você pode implementar a lógica real de cálculo de datas
    // Por enquanto, vou criar um exemplo baseado na data de início
    const startDate = new Date(financing.startDate || "2024-01-01");
    startDate.setMonth(startDate.getMonth() + installmentNumber - 1);
    return startDate.toISOString().split("T")[0];
  };

  // Atualizar contadores de atraso
  useEffect(() => {
    let delayed = 0;
    let critical = 0;

    for (let i = 1; i <= totalInstallments; i++) {
      if (!paidInstallments.includes(i)) {
        const status = getInstallmentStatus(
          i,
          getDueDateForInstallment(i),
          paidInstallments,
        );
        if (status === "delayed") delayed++;
        if (status === "critical") critical++;
      }
    }

    setDelayedCount(delayed);
    setCriticalCount(critical);
  }, [paidInstallments, totalInstallments]);

  const handleToggleInstallment = (installmentNumber: number) => {
    setPaidInstallments((prev) => {
      if (prev.includes(installmentNumber)) {
        // Remomve a parcela como paga
        return prev.filter((num) => num !== installmentNumber);
      } else {
        // adiciona a parcela como paga e ordena para manter a sequência
        return [...prev, installmentNumber].sort((a, b) => a - b);
      }
    });
  };

  // encontra a próxima parcela não paga e marca como paga
  const handlePayNextInstallment = () => {
    for (let i = 1; i <= totalInstallments; i++) {
      if (!paidInstallments.includes(i)) {
        handleToggleInstallment(i);
        break;
      }
    }
  };

  // gera uma lista de parcelas para mostrar, limitando a 8 se showInstallments for false
  const installmentsToShow = showInstallments
    ? Array.from({ length: totalInstallments }, (_, i) => i + 1)
    : Array.from({ length: Math.min(8, totalInstallments) }, (_, i) => i + 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-card rounded-2xl p-6 shadow-card"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Building2 className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h4 className="font-semibold text-card-foreground">
              {financing.name}
            </h4>
            <p className="text-sm text-muted-foreground">
              {financing.interestRate}% a.m. de juros
            </p>
          </div>
        </div>

        {/* Indicador de parcelas atrasadas */}
        {(delayedCount > 0 || criticalCount > 0) && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center gap-1 bg-expense/10 px-3 py-1 rounded-full">
                  <AlertCircle className="w-4 h-4 text-expense" />
                  <span className="text-sm font-medium text-expense">
                    {delayedCount + criticalCount} atrasada
                    {delayedCount + criticalCount > 1 ? "s" : ""}
                  </span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <div className="text-sm">
                  {delayedCount > 0 && (
                    <p className="text-warning">
                      {delayedCount} parcela{delayedCount > 1 ? "s" : ""} com
                      até 30 dias de atraso
                    </p>
                  )}
                  {criticalCount > 0 && (
                    <p className="text-expense">
                      {criticalCount} parcela{criticalCount > 1 ? "s" : ""} com
                      mais de 30 dias de atraso
                    </p>
                  )}
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>

      {/* Progresso */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-muted-foreground">Progresso</span>
          <span className="font-medium text-card-foreground">
            {paidCount}/{totalInstallments} parcelas
          </span>
        </div>
        <Progress value={progress} className="h-3" />
      </div>

      {/* Marcadores de parcelas */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-card-foreground">
            Marcar parcelas pagas:
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowInstallments(!showInstallments)}
            className="h-8 px-2"
          >
            {showInstallments ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Legenda de status */}
        <div className="flex gap-3 mb-3 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-primary"></div>
            <span className="text-muted-foreground">Paga</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-warning"></div>
            <span className="text-muted-foreground">Atrasada (≤30d)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-expense"></div>
            <span className="text-muted-foreground">Atrasada ({">"}30d)</span>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {installmentsToShow.map((num) => {
            const dueDate = getDueDateForInstallment(num);
            const status = getInstallmentStatus(num, dueDate, paidInstallments);

            return (
              <TooltipProvider key={num}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div
                      className={`
                        relative flex items-center justify-center
                        ${status !== "pending" ? "rounded-lg" : ""}
                      `}
                    >
                      <Checkbox
                        id={`${financing.id}-installment-${num}`}
                        checked={paidInstallments.includes(num)}
                        onCheckedChange={() => handleToggleInstallment(num)}
                        className="absolute opacity-0 w-full h-full cursor-pointer"
                      />
                      <label
                        htmlFor={`${financing.id}-installment-${num}`}
                        className={`
                          w-full text-center py-2 text-sm rounded-lg cursor-pointer
                          transition-colors
                          ${getStatusStyles(status)}
                        `}
                      >
                        {num}
                      </label>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <div className="text-sm">
                      <p>Parcela {num}</p>
                      <p className="text-muted-foreground">
                        Vencimento: {dueDate}
                      </p>
                      {status === "delayed" && (
                        <p className="text-warning">
                          Atrasada {getDelayDays(dueDate)} dias
                        </p>
                      )}
                      {status === "critical" && (
                        <p className="text-expense">
                          Atrasada {getDelayDays(dueDate)} dias
                        </p>
                      )}
                      {status === "paid" && (
                        <p className="text-primary">Paga</p>
                      )}
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            );
          })}
        </div>
        {!showInstallments && totalInstallments > 8 && (
          <p className="text-xs text-muted-foreground mt-2 text-center">
            +{totalInstallments - 8} parcelas restantes
          </p>
        )}
      </div>

      {/* Valores */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="p-3 rounded-xl bg-income/10">
          <p className="text-xs text-muted-foreground mb-1">Valor Pago</p>
          <p className="font-bold text-income">{formatCurrency(paidValue)}</p>
        </div>
        <div className="p-3 rounded-xl bg-expense/10">
          <p className="text-xs text-muted-foreground mb-1">Valor Restante</p>
          <p className="font-bold text-expense">
            {formatCurrency(remainingValue)}
          </p>
        </div>
      </div>

      {/* Informações de juros */}
      <div className="p-3 rounded-xl bg-warning/10 mb-4">
        <div className="flex items-center gap-2 mb-1">
          <Calculator className="w-4 h-4 text-warning" />
          <span className="text-sm text-muted-foreground">
            Juros Total Estimado
          </span>
        </div>
        <p className="font-bold text-warning">
          {formatCurrency(totalInterest)}
        </p>
      </div>

      {/* Amortização */}
      <div className="p-3 rounded-xl bg-primary/10 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground mb-1">
              Valor Amortizado
            </p>
            <p className="font-bold text-primary">
              {formatCurrency(amortized)}
            </p>
          </div>
          <button
            className="text-xs text-primary hover:underline"
            onClick={() => setAmortized(amortized + 500)}
          >
            + Amortizar
          </button>
        </div>
      </div>

      {/* Pay installment action */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
        <div className="flex items-center gap-3">
          <Checkbox
            id={`pay-${financing.id}`}
            onCheckedChange={handlePayNextInstallment}
            disabled={paidCount >= totalInstallments}
          />
          <label
            htmlFor={`pay-${financing.id}`}
            className="text-sm font-medium text-card-foreground cursor-pointer"
          >
            Marcar próxima parcela como paga
          </label>
        </div>
        <span className="font-semibold text-card-foreground">
          {formatCurrency(financing.installmentValue)}
        </span>
      </div>
    </motion.div>
  );
}
