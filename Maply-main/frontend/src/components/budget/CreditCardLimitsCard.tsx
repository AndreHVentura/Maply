import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard,
  Plus,
  MoreVertical,
  Edit2,
  Trash2,
  X,
  Check,
  Settings2,
} from "lucide-react";
import { formatCurrency, CreditCard as CreditCardType } from "@/data/mockData";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CreditCardLimitsCardProps {
  cards: CreditCardType[];
  onAddCard?: (card: Omit<CreditCardType, "id">) => void;
  onUpdateCard?: (id: string, updates: Partial<CreditCardType>) => void;
  onDeleteCard?: (id: string) => void;
}

export function CreditCardLimitsCard({
  cards,
  onAddCard,
  onUpdateCard,
  onDeleteCard,
}: CreditCardLimitsCardProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState<CreditCardType | null>(null);
  const [newCard, setNewCard] = useState({
    name: "",
    limit: "",
    used: "",
    targetLimit: "",
    color: "#6A00F4",
  });
  const [editValues, setEditValues] = useState({
    limit: 0,
    used: 0,
    targetLimit: 0,
  });

  const colors = [
    "#11082F",
    "#0F0059",
    "#5E1FE7",
    "#6A00F4",
    "#8900F2",
    "#F20089",
    "#FD0251",
    "#D6D5D5",
  ];

  const handleAddCard = () => {
    if (!newCard.name || !newCard.limit) return;

    onAddCard?.({
      name: newCard.name,
      limit: parseFloat(newCard.limit),
      used: parseFloat(newCard.used) || 0,
      targetLimit: parseFloat(newCard.targetLimit) || parseFloat(newCard.limit),
      color: newCard.color,
    });

    setNewCard({
      name: "",
      limit: "",
      used: "",
      targetLimit: "",
      color: "#6A00F4",
    });
    setShowAddModal(false);
  };

  const handleEditCard = () => {
    if (!selectedCard) return;

    onUpdateCard?.(selectedCard.id, editValues);
    setShowEditModal(false);
    setSelectedCard(null);
  };

  const handleDeleteCard = () => {
    if (!selectedCard) return;

    onDeleteCard?.(selectedCard.id);
    setShowDeleteModal(false);
    setSelectedCard(null);
  };

  const openEditModal = (card: CreditCardType) => {
    setSelectedCard(card);
    setEditValues({
      limit: card.limit,
      used: card.used,
      targetLimit: card.targetLimit,
    });
    setShowEditModal(true);
  };

  const openDeleteModal = (card: CreditCardType) => {
    setSelectedCard(card);
    setShowDeleteModal(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl p-6 shadow-card"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            <h3 className="font-display text-lg font-semibold text-card-foreground">
              Limites dos Cartões
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={() => setShowAddModal(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              Adicionar
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {cards.map((card, index) => {
            const usedPercentage = (card.used / card.limit) * 100;
            const targetPercentage = (card.targetLimit / card.limit) * 100;
            const availableLimit = Math.max(card.limit - card.used, 0);
            const availableInTarget = card.targetLimit - card.used;
            const isOverTarget = card.used > card.targetLimit;

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: card.color }}
                    >
                      {card.name[0]}
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">
                        {card.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Limite: {formatCurrency(card.limit)}
                      </p>
                      <p className="text-xs text-income">
                        Disponivel: {formatCurrency(availableLimit)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="text-right mr-2">
                      <p className="font-semibold text-card-foreground">
                        {formatCurrency(card.used)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        de {formatCurrency(card.targetLimit)} meta
                      </p>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="z-[100]">
                        <DropdownMenuItem onClick={() => openEditModal(card)}>
                          <Edit2 className="w-4 h-4 mr-2" />
                          Editar limites
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => openDeleteModal(card)}
                          className="text-expense"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Excluir cartão
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>

                {/* Progress bar with target marker */}
                <div className="relative">
                  <div className="h-3 bg-secondary rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(usedPercentage, 100)}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className={cn(
                        "h-full rounded-full",
                        isOverTarget ? "bg-expense" : "bg-primary",
                      )}
                      style={{
                        backgroundColor: isOverTarget ? undefined : card.color,
                      }}
                    />
                  </div>

                  {/* Target marker */}
                  <div
                    className="absolute top-0 w-0.5 h-3 bg-foreground/30"
                    style={{ left: `${targetPercentage}%` }}
                  />
                </div>

                {/* Available amount */}
                <div
                  className={cn(
                    "flex items-center justify-between text-sm p-2 rounded-lg",
                    isOverTarget
                      ? "bg-expense/10 text-expense"
                      : "bg-income/10 text-income",
                  )}
                >
                  <span>
                    {isOverTarget ? "Acima da meta" : "Disponível na meta"}
                  </span>
                  <span className="font-semibold">
                    {isOverTarget
                      ? `-${formatCurrency(card.used - card.targetLimit)}`
                      : formatCurrency(availableInTarget)}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {cards.length === 0 && (
            <div className="text-center py-8">
              <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">Nenhum cartão cadastrado</p>
              <Button
                variant="link"
                onClick={() => setShowAddModal(true)}
                className="mt-2"
              >
                Adicionar primeiro cartão
              </Button>
            </div>
          )}
        </div>
      </motion.div>

      {/* Modal de Adicionar Cartão */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-[200]"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-card rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-card-foreground">
                  Adicionar Novo Cartão
                </h3>
                <button onClick={() => setShowAddModal(false)}>
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="card-name">Nome do Cartão</Label>
                  <Input
                    id="card-name"
                    placeholder="Ex: Nubank, Inter..."
                    value={newCard.name}
                    onChange={(e) =>
                      setNewCard({ ...newCard, name: e.target.value })
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="card-limit">Limite Total (R$)</Label>
                  <Input
                    id="card-limit"
                    type="number"
                    placeholder="10000"
                    value={newCard.limit}
                    onChange={(e) =>
                      setNewCard({ ...newCard, limit: e.target.value })
                    }
                  />
                </div>

                <div>
                  <Label htmlFor="card-target">Meta de Uso (R$)</Label>
                  <Input
                    id="card-target"
                    type="number"
                    placeholder="5000"
                    value={newCard.targetLimit}
                    onChange={(e) =>
                      setNewCard({ ...newCard, targetLimit: e.target.value })
                    }
                  />
                </div>

                <div>
                  <Label>Cor do Cartão</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        className={`w-8 h-8 rounded-full transition-all ${
                          newCard.color === color
                            ? "ring-2 ring-offset-2 ring-primary scale-110"
                            : ""
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => setNewCard({ ...newCard, color })}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1" onClick={handleAddCard}>
                    Adicionar Cartão
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowAddModal(false)}
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Editar Cartão */}
      <AnimatePresence>
        {showEditModal && selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-[200]"
            onClick={() => setShowEditModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-card rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-card-foreground">
                  Editar {selectedCard.name}
                </h3>
                <button onClick={() => setShowEditModal(false)}>
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <Label className="flex justify-between">
                    <span>Limite Total</span>
                    <span className="text-primary">
                      {formatCurrency(editValues.limit)}
                    </span>
                  </Label>
                  <Slider
                    value={[editValues.limit]}
                    min={0}
                    max={20000}
                    step={100}
                    onValueChange={(value) =>
                      setEditValues({ ...editValues, limit: value[0] })
                    }
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="flex justify-between">
                    <span>Meta de Uso</span>
                    <span className="text-primary">
                      {formatCurrency(editValues.targetLimit)}
                    </span>
                  </Label>
                  <Slider
                    value={[editValues.targetLimit]}
                    min={0}
                    max={editValues.limit}
                    step={100}
                    onValueChange={(value) =>
                      setEditValues({ ...editValues, targetLimit: value[0] })
                    }
                    className="mt-2"
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1" onClick={handleEditCard}>
                    <Check className="w-4 h-4 mr-2" />
                    Salvar Alterações
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowEditModal(false)}
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Confirmar Exclusão */}
      <AnimatePresence>
        {showDeleteModal && selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-[200]"
            onClick={() => setShowDeleteModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-card rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-card-foreground">
                  Excluir Cartão
                </h3>
                <button onClick={() => setShowDeleteModal(false)}>
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <div className="text-center mb-6">
                <div
                  className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl"
                  style={{ backgroundColor: selectedCard.color }}
                >
                  {selectedCard.name[0]}
                </div>
                <p className="text-card-foreground mb-2">
                  Tem certeza que deseja excluir o cartão{" "}
                  <strong>{selectedCard.name}</strong>?
                </p>
                <p className="text-sm text-muted-foreground">
                  Esta ação não pode ser desfeita.
                </p>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="destructive"
                  className="flex-1"
                  onClick={handleDeleteCard}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Excluir
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancelar
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
