import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CreditCard } from 'lucide-react';
import { formatCurrency } from '@/data/mockData';

interface CardUsageChartProps {
  data: Array<{ month: string; nubank: number; inter: number; c6: number }>;
}

export function CardUsageChart({ data }: CardUsageChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-card rounded-2xl p-6 shadow-card"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-primary" />
          <h3 className="font-display text-lg font-semibold text-card-foreground">
            Uso dos Cartões
          </h3>
        </div>
        <span className="text-sm text-muted-foreground">Últimos 5 meses</span>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
              tickFormatter={(value) => `R$${(value / 1000).toFixed(1)}k`}
            />
            <Tooltip 
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '0.75rem',
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="Bradesco" 
              name="Bradesco"
              stroke="#ef0000" 
              strokeWidth={3}
              dot={{ fill: '#ef0000', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="Caju" 
              name="Caju"
              stroke="#ff7300" 
              strokeWidth={3}
              dot={{ fill: '#ff7300', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="C6" 
              name="C6"
              stroke="#1F1F1F" 
              strokeWidth={3}
              dot={{ fill: '#1F1F1F', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="Nubank" 
              name="Nubank"
              stroke="#8B5CF6" 
              strokeWidth={3}
              dot={{ fill: '#8B5CF6', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="Santander" 
              name="Santander"
              stroke="#8b0202" 
              strokeWidth={3}
              dot={{ fill: '#8b0202', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Card usage summary */}
      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
        <div className="text-center">
          <div className="w-3 h-3 rounded-full bg-[#8B5CF6] mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">Nubank</p>
          <p className="font-semibold text-card-foreground">{formatCurrency(683.23)}</p>
        </div>
        <div className="text-center">
          <div className="w-3 h-3 rounded-full bg-[#F97316] mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">Caju</p>
          <p className="font-semibold text-card-foreground">{formatCurrency(570)}</p>
        </div>
        <div className="text-center">
          <div className="w-3 h-3 rounded-full bg-[#1F1F1F] mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">C6 Bank</p>
          <p className="font-semibold text-card-foreground">{formatCurrency(100)}</p>
        </div>
        <div className="text-center">
          <div className="w-3 h-3 rounded-full bg-[#ef0000] mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">Bradesco</p>
          <p className="font-semibold text-card-foreground">{formatCurrency(603.88)}</p>
        </div>
        <div className="text-center">
          <div className="w-3 h-3 rounded-full bg-[#8b0202] mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">Santander</p>
          <p className="font-semibold text-card-foreground">{formatCurrency(33.25)}</p>
        </div>
      </div>
    </motion.div>
  );
}
