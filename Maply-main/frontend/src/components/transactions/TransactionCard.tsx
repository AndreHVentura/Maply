import { motion } from 'framer-motion';
import { Plus, Trash2, Edit2, GripVertical } from 'lucide-react';
import { formatCurrency } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { useState } from 'react';

interface Transaction {
  id: string;
  description: string;
  value: number;
  category: string;
  bank?: string;
}

interface TransactionCardProps {
  title: string;
  transactions: Transaction[];
  categories: string[];
  banks?: string[];
  color?: 'expense' | 'warning' | 'primary';
}

export function TransactionCard({ 
  title, 
  transactions: initialTransactions, 
  categories,
  banks = [],
  color = 'expense' 
}: TransactionCardProps) {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [editingId, setEditingId] = useState<string | null>(null);
  const total = transactions.reduce((acc, t) => acc + t.value, 0);

  const colorClasses = {
    expense: 'text-expense',
    warning: 'text-warning',
    primary: 'text-primary',
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(transactions);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setTransactions(items);
  };

  const addTransaction = () => {
    const newTransaction: Transaction = {
      id: `new-${Date.now()}`,
      description: 'Nova transação',
      value: 0,
      category: categories[0],
      bank: banks.length > 0 ? banks[0] : undefined,
    };
    setTransactions([...transactions, newTransaction]);
    setEditingId(newTransaction.id);
  };

  const removeTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const updateTransaction = (id: string, field: keyof Transaction, value: string | number) => {
    setTransactions(transactions.map(t => 
      t.id === id ? { ...t, [field]: value } : t
    ));
  };

  const hasBank = banks.length > 0;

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
        <Button size="sm" className="gap-2" onClick={addTransaction}>
          <Plus className="w-4 h-4" />
          Adicionar
        </Button>
      </div>

      {/* Header */}
      <div className="grid grid-cols-12 gap-2 px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider border-b border-border">
        <div className="col-span-1"></div>
        <div className="col-span-3">Descrição</div>
        {hasBank && <div className="col-span-2">Banco</div>}
        <div className="col-span-2 text-right">Valor</div>
        <div className="col-span-3">Categoria</div>
        <div className="col-span-1"></div>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId={`transaction-list-${title}`}>
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-2 mt-2"
            >
              {transactions.map((transaction, index) => (
                <Draggable key={transaction.id} draggableId={transaction.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className={`grid grid-cols-12 gap-2 items-center p-3 rounded-xl transition-all ${
                        snapshot.isDragging ? 'shadow-lg scale-[1.02] bg-secondary' : 'bg-secondary/50'
                      }`}
                    >
                      <div
                        {...provided.dragHandleProps}
                        className="col-span-1 cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground"
                      >
                        <GripVertical className="w-4 h-4" />
                      </div>
                      
                      <div className="col-span-3">
                        {editingId === transaction.id ? (
                          <Input 
                            value={transaction.description}
                            onChange={(e) => updateTransaction(transaction.id, 'description', e.target.value)}
                            onBlur={() => setEditingId(null)}
                            className="h-8 text-sm"
                            autoFocus
                          />
                        ) : (
                          <p 
                            className="font-medium text-sm text-card-foreground truncate cursor-pointer hover:text-primary"
                            onClick={() => setEditingId(transaction.id)}
                          >
                            {transaction.description}
                          </p>
                        )}
                      </div>

                      {/* Coluna do Banco - Sempre como Dropdown */}
                      {hasBank && (
                        <div className="col-span-2">
                          <Select 
                            value={transaction.bank || banks[0]}
                            onValueChange={(value) => {
                              updateTransaction(transaction.id, 'bank', value);
                              setEditingId(null);
                            }}
                          >
                            <SelectTrigger className="h-8 text-xs bg-transparent border-0 hover:bg-secondary/50 focus:ring-0">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {banks.map(bank => (
                                <SelectItem key={bank} value={bank} className="text-xs">
                                  {bank}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                      
                      <div className="col-span-2 text-right">
                        {editingId === transaction.id ? (
                          <Input 
                            type="number"
                            value={transaction.value}
                            onChange={(e) => updateTransaction(transaction.id, 'value', parseFloat(e.target.value) || 0)}
                            className="h-8 text-sm text-right"
                          />
                        ) : (
                          <span 
                            className={`font-semibold text-sm ${colorClasses[color]} cursor-pointer hover:text-primary`}
                            onClick={() => setEditingId(transaction.id)}
                          >
                            {formatCurrency(transaction.value)}
                          </span>
                        )}
                      </div>
                      
                      {/* Coluna da Categoria - Sempre como Dropdown */}
                      <div className="col-span-3">
                        <Select 
                          value={transaction.category}
                          onValueChange={(value) => {
                            updateTransaction(transaction.id, 'category', value);
                            setEditingId(null);
                          }}
                        >
                          <SelectTrigger className="h-8 text-xs bg-transparent border-0 hover:bg-secondary/50 focus:ring-0">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map(cat => (
                              <SelectItem key={cat} value={cat} className="text-xs">
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="col-span-1 flex justify-end gap-1">
                        <button 
                          className="text-muted-foreground hover:text-primary transition-colors"
                          onClick={() => setEditingId(editingId === transaction.id ? null : transaction.id)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          className="text-muted-foreground hover:text-expense transition-colors"
                          onClick={() => removeTransaction(transaction.id)}
                        >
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

      {/* Footer com total */}
      <div className="mt-4 pt-4 border-t border-border flex justify-end">
        <div className="w-1/3">
          <div className="flex justify-between items-center">
            <span className="font-medium text-muted-foreground">Total</span>
            <span className={`text-xl font-bold ${colorClasses[color]}`}>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}