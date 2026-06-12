import { motion } from 'framer-motion';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { formatCurrency, IncomeSource } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { useState } from 'react';

interface IncomeTableProps {
  sources: IncomeSource[];
}

export function IncomeTable({ sources: initialSources }: IncomeTableProps) {
  const [sources, setSources] = useState(initialSources);
  const total = sources.reduce((acc, source) => acc + source.value, 0);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(sources);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setSources(items);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-6 shadow-card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-semibold text-card-foreground">
          Fontes de Renda
        </h3>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          Adicionar
        </Button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="income-list">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-2"
            >
              {sources.map((source, index) => (
                <Draggable key={source.id} draggableId={source.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`flex items-center gap-3 p-3 rounded-xl bg-secondary/50 transition-all ${
                        snapshot.isDragging ? 'shadow-lg scale-[1.02]' : ''
                      }`}
                    >
                      <div
                        {...provided.dragHandleProps}
                        className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground"
                      >
                        <GripVertical className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-card-foreground text-sm">
                          {source.description}
                        </p>
                      </div>
                      <span className="font-semibold text-income">
                        {formatCurrency(source.value)}
                      </span>
                      <button className="text-muted-foreground hover:text-expense transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
        <span className="font-medium text-muted-foreground">Total</span>
        <span className="text-xl font-bold text-income">{formatCurrency(total)}</span>
      </div>
    </motion.div>
  );
}
