import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Edit2, Plus, TrendingDown, TrendingUp, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatCurrency, Investment } from '@/data/mockData';
import { cn } from '@/lib/utils';

interface EditableInvestmentCardProps {
  investment: Investment;
  index: number;
  onUpdate: (id: string, updates: Partial<Investment>) => void;
  onAddValue: (id: string, amount: number) => void;
}

const typeColors = {
  CDB: 'from-[#5E1FE7] to-[#6A00F4]',
  CDI: 'from-[#6A00F4] to-[#8900F2]',
  'CrÃ©dito ImobiliÃ¡rio': 'from-[#8900F2] to-[#F20089]',
  'PoupanÃ§a': 'from-[#F20089] to-[#FD0251]',
};

export function EditableInvestmentCard({
  investment,
  index,
  onUpdate,
  onAddValue,
}: EditableInvestmentCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValues, setEditValues] = useState({
    name: investment.name,
    initialValue: investment.initialValue,
    rate: investment.rate,
  });
  const [addAmount, setAddAmount] = useState('');
  const [showAddInput, setShowAddInput] = useState(false);

  const growth = ((investment.currentValue - investment.initialValue) / investment.initialValue) * 100;
  const profit = investment.currentValue - investment.initialValue;
  const isPositive = growth > 0;

  const handleSave = () => {
    onUpdate(investment.id, {
      name: editValues.name,
      initialValue: editValues.initialValue,
      rate: editValues.rate,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValues({
      name: investment.name,
      initialValue: investment.initialValue,
      rate: investment.rate,
    });
    setIsEditing(false);
  };

  const handleAddValue = () => {
    const amount = parseFloat(addAmount);

    if (amount > 0) {
      onAddValue(investment.id, amount);
      setAddAmount('');
      setShowAddInput(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div
            className={cn(
              'inline-flex px-3 py-1 rounded-full text-xs font-medium text-white mb-2',
              `bg-gradient-to-r ${typeColors[investment.type]}`,
            )}
          >
            {investment.type}
          </div>
          {isEditing ? (
            <Input
              value={editValues.name}
              onChange={(event) => setEditValues({ ...editValues, name: event.target.value })}
              className="h-8 text-sm font-medium"
            />
          ) : (
            <h4 className="font-medium text-card-foreground">{investment.name}</h4>
          )}
        </div>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="p-1.5 rounded-lg bg-income/10 text-income hover:bg-income/20 transition-colors"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                onClick={handleCancel}
                className="p-1.5 rounded-lg bg-expense/10 text-expense hover:bg-expense/20 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 rounded-lg bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex justify-end mb-3">
        <div
          className={cn(
            'flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-medium',
            isPositive ? 'bg-income/10 text-income' : 'bg-expense/10 text-expense',
          )}
        >
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          {growth.toFixed(2)}%
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Investido</span>
          {isEditing ? (
            <Input
              type="number"
              value={editValues.initialValue}
              onChange={(event) =>
                setEditValues({ ...editValues, initialValue: parseFloat(event.target.value) || 0 })
              }
              className="h-8 w-32 text-sm text-right"
            />
          ) : (
            <span className="font-medium text-card-foreground">
              {formatCurrency(investment.initialValue)}
            </span>
          )}
        </div>

        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Valor Atual</span>
          <span className="font-bold text-lg text-card-foreground">
            {formatCurrency(investment.currentValue)}
          </span>
        </div>

        <div className="pt-3 border-t border-border flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Rendimento</span>
          <span className={cn('font-semibold', isPositive ? 'text-income' : 'text-expense')}>
            {isPositive ? '+' : ''}
            {formatCurrency(profit)}
          </span>
        </div>

        <div className="flex justify-between items-center text-xs">
          <span className="text-muted-foreground">
            Taxa:{' '}
            {isEditing ? (
              <Input
                type="number"
                step="0.01"
                value={editValues.rate}
                onChange={(event) =>
                  setEditValues({ ...editValues, rate: parseFloat(event.target.value) || 0 })
                }
                className="h-6 w-16 text-xs inline-block ml-1"
              />
            ) : (
              `${investment.rate}%`
            )}{' '}
            a.a.
          </span>
          <span className="text-muted-foreground">
            Desde {new Date(investment.startDate).toLocaleDateString('pt-BR')}
          </span>
        </div>

        <div className="pt-3 border-t border-border">
          {showAddInput ? (
            <div className="flex gap-2">
              <Input
                type="number"
                placeholder="Valor"
                value={addAmount}
                onChange={(event) => setAddAmount(event.target.value)}
                className="h-8 text-sm"
              />
              <Button size="sm" onClick={handleAddValue} className="h-8">
                <Check className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowAddInput(false)}
                className="h-8"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="w-full gap-2"
              onClick={() => setShowAddInput(true)}
            >
              <Plus className="w-4 h-4" />
              Nova aplicacao
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
