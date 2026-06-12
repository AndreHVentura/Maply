import { motion } from 'framer-motion';
import { Lightbulb, TrendingUp, AlertTriangle, Target, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Insight {
  id: string;
  type: 'success' | 'warning' | 'info' | 'tip';
  title: string;
  description: string;
}

interface InsightsCardProps {
  insights: Insight[];
}

const iconMap = {
  success: TrendingUp,
  warning: AlertTriangle,
  info: Target,
  tip: Sparkles,
};

const colorMap = {
  success: 'bg-income/10 text-income border-income/20',
  warning: 'bg-warning/10 text-warning border-warning/20',
  info: 'bg-primary/10 text-primary border-primary/20',
  tip: 'bg-accent/10 text-accent border-accent/20',
};

export function InsightsCard({ insights }: InsightsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-card rounded-2xl p-6 shadow-card"
    >
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-warning" />
        <h3 className="font-display text-lg font-semibold text-card-foreground">
          Insights Financeiros
        </h3>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {insights.map((insight, index) => {
          const Icon = iconMap[insight.type];
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className={cn(
                'p-4 rounded-xl border',
                colorMap[insight.type]
              )}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-1">{insight.title}</h4>
                  <p className="text-xs opacity-80 leading-relaxed">
                    {insight.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
