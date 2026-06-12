import { useState } from "react";
import { motion } from "framer-motion";
import { Repeat, Plus, Trash2, Edit2, Check, X } from "lucide-react";
import { RecurringRule, EventType } from "@/pages/Calendario";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface RecurringRulesCardProps {
  rules: RecurringRule[];
  setRules: (rules: RecurringRule[]) => void;
  onApplyRule: (rule: RecurringRule) => void;
}

export function RecurringRulesCard({
  rules,
  setRules,
  onApplyRule,
}: RecurringRulesCardProps) {
  const [showNewRule, setShowNewRule] = useState(false);
  const [editingRule, setEditingRule] = useState<RecurringRule | null>(null);
  const [newRule, setNewRule] = useState({
    day: 1,
    type: "expense" as EventType,
    description: "",
    value: "",
    color: "#ef4444",
  });

  const handleAddRule = () => {
    const rule: RecurringRule = {
      id: Date.now().toString(),
      day: newRule.day,
      type: newRule.type,
      description: newRule.description,
      value: newRule.value ? parseFloat(newRule.value) : undefined,
      color: newRule.color,
      pattern: "monthly",
    };
    setRules([...rules, rule]);
    setShowNewRule(false);
    setNewRule({
      day: 1,
      type: "expense",
      description: "",
      value: "",
      color: "#ef4444",
    });
  };

  const handleDeleteRule = (id: string) => {
    setRules(rules.filter((r) => r.id !== id));
  };

  const getTypeColor = (type: EventType) => {
    switch (type) {
      case "income":
        return "#10b981";
      case "expense":
        return "#ef4444";
      case "invoice":
        return "#f97316";
      case "invoice_close":
        return "#f59e0b";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-6 shadow-card"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Repeat className="w-5 h-5 text-primary" />
          <h3 className="font-display text-lg font-semibold text-card-foreground">
            Regras Recorrentes
          </h3>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowNewRule(true)}
          className="gap-1"
        >
          <Plus className="w-4 h-4" />
          Nova Regra
        </Button>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        Configure regras para aplicar automaticamente em todos os meses
      </p>

      {/* Lista de regras */}
      <div className="space-y-3 mb-4">
        {rules.map((rule) => (
          <motion.div
            key={rule.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center justify-between p-3 rounded-xl bg-secondary/50"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: rule.color }}
              />
              <div>
                <p className="font-medium text-card-foreground text-sm">
                  Dia {rule.day} - {rule.description}
                </p>
                <p className="text-xs text-muted-foreground">
                  {rule.type === "income"
                    ? "Recebimento"
                    : rule.type === "expense"
                      ? "Pagamento"
                      : rule.type === "invoice"
                        ? "Fatura"
                        : "Fechamento"}
                  {rule.value && ` • R$ ${rule.value}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onApplyRule(rule)}
              >
                <Check className="w-4 h-4 text-green-500" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleDeleteRule(rule.id)}
              >
                <Trash2 className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Formulário de nova regra */}
      {showNewRule && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-border pt-4 mt-2"
        >
          <h4 className="font-medium text-card-foreground mb-3">
            Nova Regra Recorrente
          </h4>

          <div className="space-y-3">
            <div>
              <Label htmlFor="day">Dia do mês</Label>
              <Input
                id="day"
                type="number"
                min="1"
                max="31"
                value={newRule.day}
                onChange={(e) =>
                  setNewRule({ ...newRule, day: parseInt(e.target.value) })
                }
              />
            </div>

            <div>
              <Label>Tipo</Label>
              <RadioGroup
                value={newRule.type}
                onValueChange={(value: EventType) => {
                  setNewRule({
                    ...newRule,
                    type: value,
                    color: getTypeColor(value),
                  });
                }}
                className="flex flex-wrap gap-4 mt-2"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="income" id="rule-income" />
                  <Label htmlFor="rule-income" className="text-green-500">
                    Recebimento
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="expense" id="rule-expense" />
                  <Label htmlFor="rule-expense" className="text-red-500">
                    Pagamento
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="invoice_close" id="rule-close" />
                  <Label htmlFor="rule-close" className="text-yellow-500">
                    Fechamento
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label htmlFor="rule-description">Descrição</Label>
              <Input
                id="rule-description"
                value={newRule.description}
                onChange={(e) =>
                  setNewRule({ ...newRule, description: e.target.value })
                }
                placeholder="Ex: Salário, Aluguel..."
              />
            </div>

            <div>
              <Label htmlFor="rule-value">Valor (opcional)</Label>
              <Input
                id="rule-value"
                type="number"
                value={newRule.value}
                onChange={(e) =>
                  setNewRule({ ...newRule, value: e.target.value })
                }
                placeholder="R$ 0,00"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button className="flex-1" onClick={handleAddRule}>
                Salvar Regra
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowNewRule(false)}
              >
                Cancelar
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Dica de uso */}
      <div className="mt-4 p-3 rounded-xl bg-primary/5 border border-primary/20">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-primary">💡 Dica:</span> Use as
          regras recorrentes para aplicar automaticamente eventos em todos os
          meses. Por exemplo, configure o dia do seu salário e clique no botão ✓
          para aplicar em todos os meses futuros.
        </p>
      </div>
    </motion.div>
  );
}
