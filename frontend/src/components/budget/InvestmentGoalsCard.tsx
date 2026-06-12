import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  Plus,
  Edit2,
  Trash2,
  GripVertical,
  X,
  Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { formatCurrency } from '@/data/mockData';

export type InvestmentType = 'cdb' | 'cdi' | 'realestate' | 'savings' | 'stocks' | 'other';

export interface InvestmentGoal {
  id: string;
  name: string;
  type: InvestmentType;
  targetAmount: number;
  duePeriod?: string;
  color?: string;
}

interface InvestmentGoalsCardProps {
  goals: InvestmentGoal[];
  onAddGoal: (goal: Omit<InvestmentGoal, 'id'>) => void;
  onUpdateGoal: (id: string, goal: Partial<InvestmentGoal>) => void;
  onDeleteGoal: (id: string) => void;
}

const investmentTypeLabels = {
  cdb: 'CDB',
  cdi: 'CDI',
  realestate: 'Crédito Imobiliário',
  savings: 'Poupança',
  stocks: 'Ações',
  other: 'Outro',
};

const periodOptions = [
  '1 mês',
  '3 meses',
  '6 meses',
  '1 ano',
  '2 anos',
  '3 anos',
  '5 anos',
  '10 anos',
];

export function InvestmentGoalsCard({
  goals,
  onAddGoal,
  onUpdateGoal,
  onDeleteGoal,
}: InvestmentGoalsCardProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<InvestmentGoal | null>(null);
  const [newGoal, setNewGoal] = useState({
    name: '',
    type: 'cdb' as InvestmentType,
    targetAmount: '',
    duePeriod: '',
  });
  const [editValues, setEditValues] = useState({
    name: '',
    type: 'cdb' as InvestmentType,
    targetAmount: 0,
    duePeriod: '',
  });

  const totalInvested = goals.reduce((acc, goal) => acc + goal.targetAmount, 0);

  const handleAddGoal = () => {
    if (!newGoal.name || !newGoal.targetAmount) return;

    onAddGoal({
      name: newGoal.name,
      type: newGoal.type,
      targetAmount: parseFloat(newGoal.targetAmount),
      duePeriod: newGoal.duePeriod || undefined,
    });

    setNewGoal({
      name: '',
      type: 'cdb',
      targetAmount: '',
      duePeriod: '',
    });
    setShowAddModal(false);
  };

  const handleEditGoal = () => {
    if (!selectedGoal) return;

    onUpdateGoal(selectedGoal.id, editValues);
    setShowEditModal(false);
    setSelectedGoal(null);
  };

  const openEditModal = (goal: InvestmentGoal) => {
    setSelectedGoal(goal);
    setEditValues({
      name: goal.name,
      type: goal.type,
      targetAmount: goal.targetAmount,
      duePeriod: goal.duePeriod || '',
    });
    setShowEditModal(true);
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    // Implementar reordenação se necessário
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl p-6 shadow-card"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-card-foreground">
                Investimentos / Reservas
              </h3>
              <p className="text-sm text-muted-foreground">
                Acompanhe seus objetivos financeiros
              </p>
            </div>
          </div>
          <Button onClick={() => setShowAddModal(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Adicionar
          </Button>
        </div>

        {/* Table Header */}
        <div className="grid grid-cols-12 gap-2 px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider border-b border-border">
          <div className="col-span-1"></div>
          <div className="col-span-3">Descrição</div>
          <div className="col-span-2 text-right">Valor</div>
          <div className="col-span-3">Categoria</div>
          <div className="col-span-2">Prazo</div>
          <div className="col-span-1"></div>
        </div>

        {/* Goals List */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="investment-list">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="space-y-2 mt-2"
              >
                <AnimatePresence>
                  {goals.map((goal, index) => (
                    <Draggable key={goal.id} draggableId={goal.id} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`grid grid-cols-12 gap-2 items-center p-3 rounded-xl transition-all bg-secondary/50 ${
                            snapshot.isDragging ? 'shadow-lg scale-[1.02] bg-secondary' : ''
                          }`}
                        >
                          <div
                            {...provided.dragHandleProps}
                            className="col-span-1 cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground"
                          >
                            <GripVertical className="w-4 h-4" />
                          </div>

                          <div className="col-span-3">
                            <p className="font-medium text-sm text-card-foreground">
                              {goal.name}
                            </p>
                          </div>

                          <div className="col-span-2 text-right">
                            <span className="font-semibold text-sm text-primary">
                              {formatCurrency(goal.targetAmount)}
                            </span>
                          </div>

                          <div className="col-span-3">
                            <span className="text-sm text-muted-foreground">
                              {investmentTypeLabels[goal.type]}
                            </span>
                          </div>

                          <div className="col-span-2">
                            <span className="text-sm text-muted-foreground">
                              {goal.duePeriod || '-'}
                            </span>
                          </div>

                          <div className="col-span-1 flex justify-end gap-1">
                            <button
                              onClick={() => openEditModal(goal)}
                              className="p-1 text-muted-foreground hover:text-primary transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => onDeleteGoal(goal.id)}
                              className="p-1 text-muted-foreground hover:text-expense transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                </AnimatePresence>
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        {goals.length === 0 && (
          <div className="text-center py-8">
            <TrendingUp className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-muted-foreground">Nenhuma meta de investimento cadastrada</p>
            <Button variant="link" onClick={() => setShowAddModal(true)}>
              Adicionar primeira meta
            </Button>
          </div>
        )}

        {/* Footer with total */}
        <div className="mt-4 pt-4 border-t border-border flex justify-end">
          <div className="w-1/3">
            <div className="flex justify-between items-center">
              <span className="font-medium text-muted-foreground">Total</span>
              <span className="text-xl font-bold text-primary">{formatCurrency(totalInvested)}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Modal de Adicionar Meta */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-card rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-card-foreground">
                  Nova Meta de Investimento
                </h3>
                <button onClick={() => setShowAddModal(false)}>
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="goal-name">Descrição</Label>
                  <Input
                    id="goal-name"
                    placeholder="Ex: Viagem para Europa"
                    value={newGoal.name}
                    onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="goal-amount">Valor (R$)</Label>
                  <Input
                    id="goal-amount"
                    type="number"
                    placeholder="10000"
                    value={newGoal.targetAmount}
                    onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="goal-type">Categoria</Label>
                  <Select
                    value={newGoal.type}
                    onValueChange={(value: InvestmentType) => 
                      setNewGoal({ ...newGoal, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                     <SelectContent portal={false} className="z-[100]">
                      <SelectItem value="cdb">CDB</SelectItem>
                      <SelectItem value="cdi">CDI</SelectItem>
                      <SelectItem value="realestate">Crédito Imobiliário</SelectItem>
                      <SelectItem value="savings">Poupança</SelectItem>
                      <SelectItem value="stocks">Ações</SelectItem>
                      <SelectItem value="other">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="goal-period">Prazo</Label>
                  <Select
                    value={newGoal.duePeriod}
                    onValueChange={(value) => setNewGoal({ ...newGoal, duePeriod: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um prazo" />
                    </SelectTrigger>
                    {/* CORREÇÃO: Adicionado portal prop para garantir que fique acima do modal */}
                    <SelectContent portal={false} className="z-[100]">
                      {periodOptions.map((period) => (
                        <SelectItem key={period} value={period}>
                          {period}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1" onClick={handleAddGoal}>
                    <Check className="w-4 h-4 mr-2" />
                    Salvar
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => setShowAddModal(false)}>
                    Cancelar
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Editar Meta */}
      <AnimatePresence>
        {showEditModal && selectedGoal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
            onClick={() => setShowEditModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-card rounded-2xl p-6 max-w-md w-full mx-4 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-card-foreground">
                  Editar Meta
                </h3>
                <button onClick={() => setShowEditModal(false)}>
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="edit-name">Descrição</Label>
                  <Input
                    id="edit-name"
                    value={editValues.name}
                    onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="edit-amount">Valor (R$)</Label>
                  <Input
                    id="edit-amount"
                    type="number"
                    value={editValues.targetAmount}
                    onChange={(e) => setEditValues({ 
                      ...editValues, 
                      targetAmount: parseFloat(e.target.value) 
                    })}
                  />
                </div>

                <div>
                  <Label htmlFor="edit-type">Categoria</Label>
                  <Select
                    value={editValues.type}
                    onValueChange={(value: InvestmentType) => 
                      setEditValues({ ...editValues, type: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    {/* CORREÇÃO: Adicionado portal prop para garantir que fique acima do modal */}
                    <SelectContent portal={false} className="z-[100]">
                      <SelectItem value="cdb">CDB</SelectItem>
                      <SelectItem value="cdi">CDI</SelectItem>
                      <SelectItem value="realestate">Crédito Imobiliário</SelectItem>
                      <SelectItem value="savings">Poupança</SelectItem>
                      <SelectItem value="stocks">Ações</SelectItem>
                      <SelectItem value="other">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="edit-period">Prazo</Label>
                  <Select
                    value={editValues.duePeriod}
                    onValueChange={(value) => setEditValues({ ...editValues, duePeriod: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um prazo" />
                    </SelectTrigger>
                    {/* CORREÇÃO: Adicionado portal prop para garantir que fique acima do modal */}
                    <SelectContent portal={false} className="z-[100]">
                      {periodOptions.map((period) => (
                        <SelectItem key={period} value={period}>
                          {period}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button className="flex-1" onClick={handleEditGoal}>
                    <Check className="w-4 h-4 mr-2" />
                    Salvar Alterações
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => setShowEditModal(false)}>
                    Cancelar
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}