import { useState, useMemo } from 'react';
import { EditableInvestmentCard } from '@/components/investments/EditableInvestmentCard';
import { InvestmentSummary } from '@/components/investments/InvestmentSummary';
import { investments as initialInvestments, Investment } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { AddInvestmentDialog } from '@/components/investments/AddInvestmentDialog';

export default function Investimentos() {
  const [investments, setInvestments] = useState<Investment[]>(initialInvestments);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleUpdateInvestment = (id: string, updates: Partial<Investment>) => {
    setInvestments(prevInvestments =>
      prevInvestments.map(inv => {
        if (inv.id === id) {
          const updatedInv = { ...inv, ...updates };
          // Recalculate current value based on rate and time
          if (updates.initialValue || updates.rate) {
            const startDate = new Date(updatedInv.startDate);
            const now = new Date();
            const yearsElapsed = (now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365);
            const growth = Math.pow(1 + updatedInv.rate / 100, yearsElapsed) - 1;
            updatedInv.currentValue = updatedInv.initialValue * (1 + growth);
          }
          return updatedInv;
        }
        return inv;
      })
    );
  };

  const handleAddValue = (id: string, amount: number) => {
    setInvestments(prevInvestments =>
      prevInvestments.map(inv => {
        if (inv.id === id) {
          return {
            ...inv,
            initialValue: inv.initialValue + amount,
            currentValue: inv.currentValue + amount,
          };
        }
        return inv;
      })
    );
  };

  const handleAddInvestment = (newInvestment: Omit<Investment, 'id' | 'currentValue'>) => {
    const id = `inv-${Date.now()}`;
    const startDate = new Date(newInvestment.startDate);
    const now = new Date();
    const yearsElapsed = (now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365);
    const growth = Math.pow(1 + newInvestment.rate / 100, Math.max(0, yearsElapsed)) - 1;
    const currentValue = newInvestment.initialValue * (1 + growth);

    setInvestments(prev => [...prev, {
      ...newInvestment,
      id,
      currentValue,
    }]);
    setIsAddDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Investimentos
          </h1>
          <p className="text-muted-foreground">
            Acompanhe seus investimentos e veja seu patrimônio crescer
          </p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Novo Investimento
        </Button>
      </div>

      {/* Summary */}
      <InvestmentSummary investments={investments} />

      {/* Investment Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {investments.map((investment, index) => (
          <EditableInvestmentCard
            key={investment.id}
            investment={investment}
            index={index}
            onUpdate={handleUpdateInvestment}
            onAddValue={handleAddValue}
          />
        ))}
      </div>

      <AddInvestmentDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAdd={handleAddInvestment}
      />
    </div>
  );
}
