import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CreditCard } from 'lucide-react';
import { formatCurrency } from '@/data/mockData';

interface CardUsageChartProps {
  data: Array<{
    month: string;
    Bradesco: number;
    Caju: number;
    C6: number;
    Nubank: number;
    Santander: number;
  }>;
}

export function CardUsageChart({ data }: CardUsageChartProps) {
  const latestUsage = data[data.length - 1];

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
              stroke="#FD0251" 
              strokeWidth={3}
              dot={{ fill: '#FD0251', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="Caju" 
              name="Caju"
              stroke="#F20089" 
              strokeWidth={3}
              dot={{ fill: '#F20089', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="C6" 
              name="C6"
              stroke="#11082F" 
              strokeWidth={3}
              dot={{ fill: '#11082F', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="Nubank" 
              name="Nubank"
              stroke="#6A00F4" 
              strokeWidth={3}
              dot={{ fill: '#6A00F4', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
            <Line 
              type="monotone" 
              dataKey="Santander" 
              name="Santander"
              stroke="#8900F2" 
              strokeWidth={3}
              dot={{ fill: '#8900F2', strokeWidth: 2 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Card usage summary */}
      <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
        <div className="text-center">
          <div className="w-3 h-3 rounded-full bg-[#6A00F4] mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">Nubank</p>
          <p className="font-semibold text-card-foreground">{formatCurrency(latestUsage.Nubank)}</p>
        </div>
        <div className="text-center">
          <div className="w-3 h-3 rounded-full bg-[#F20089] mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">Caju</p>
          <p className="font-semibold text-card-foreground">{formatCurrency(latestUsage.Caju)}</p>
        </div>
        <div className="text-center">
          <div className="w-3 h-3 rounded-full bg-[#11082F] mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">C6 Bank</p>
          <p className="font-semibold text-card-foreground">{formatCurrency(latestUsage.C6)}</p>
        </div>
        <div className="text-center">
          <div className="w-3 h-3 rounded-full bg-[#FD0251] mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">Bradesco</p>
          <p className="font-semibold text-card-foreground">{formatCurrency(latestUsage.Bradesco)}</p>
        </div>
        <div className="text-center">
          <div className="w-3 h-3 rounded-full bg-[#8900F2] mx-auto mb-1" />
          <p className="text-xs text-muted-foreground">Santander</p>
          <p className="font-semibold text-card-foreground">{formatCurrency(latestUsage.Santander)}</p>
        </div>
      </div>
    </motion.div>
  );
}
