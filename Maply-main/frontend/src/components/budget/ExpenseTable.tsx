import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatCurrency, FixedExpense, ExtraExpense, fixedCategories, extraCategories } from '@/data/mockData';

interface ExpenseTableProps {
  title: string;
  expenses: (FixedExpense | ExtraExpense)[];
  type: 'fixed' | 'extra';
}

export function ExpenseTable({ title, expenses: initialExpenses, type }: ExpenseTableProps) {
  const [expenses, setExpenses] = useState(initialExpenses);
  const categories = type === 'fixed' ? fixedCategories : extraCategories;
  const total = expenses.reduce((acc, expense) => acc + expense.value, 0);
  const showInstallments = type === 'extra';
  const descriptionColumn = showInstallments ? 'col-span-3' : 'col-span-4';
  const categoryColumn = showInstallments ? 'col-span-3' : 'col-span-4';

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(expenses);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setExpenses(items);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-6 shadow-card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold text-card-foreground">
          {title}
        </h3>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          Adicionar
        </Button>
      </div>

      <div className="grid grid-cols-12 gap-2 px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
        <div className="col-span-1" />
        <div className={descriptionColumn}>Descricao</div>
        <div className="col-span-2 text-right">Valor</div>
        {showInstallments && <div className="col-span-2 text-center">N parcela</div>}
        <div className={categoryColumn}>Categoria</div>
        <div className="col-span-1" />
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId={`expense-list-${type}`}>
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-2"
            >
              {expenses.map((expense, index) => (
                <Draggable key={expense.id} draggableId={expense.id} index={index}>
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

                      <div className={descriptionColumn}>
                        <p className="font-medium text-sm text-card-foreground">
                          {expense.description}
                        </p>
                      </div>

                      <div className="col-span-2 text-right">
                        <span className="font-semibold text-sm text-expense">
                          {formatCurrency(expense.value)}
                        </span>
                      </div>

                      {showInstallments && (
                        <div className="col-span-2 text-center">
                          <span className="text-sm font-medium text-card-foreground">
                            {'installments' in expense && expense.installments ? expense.installments : '-'}
                          </span>
                        </div>
                      )}

                      <div className={categoryColumn}>
                        <Select defaultValue={expense.category}>
                          <SelectTrigger className="h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category} className="text-xs">
                                {category}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="col-span-1 flex justify-end">
                        <button className="text-muted-foreground hover:text-expense transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <div className="mt-4 pt-4 border-t border-border flex justify-end">
        <div className="w-1/3">
          <div className="flex justify-between items-center">
            <span className="font-medium text-muted-foreground">Total</span>
            <span className="text-xl font-bold text-expense">{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
