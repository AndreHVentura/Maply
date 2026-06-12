import { motion } from 'framer-motion';
import { Moon, Sun, Palette, Bell, Shield, User, CreditCard, Download } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

export default function Configuracoes() {
  const [isDark, setIsDark] = useState(false);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const settingSections = [
    {
      title: 'Aparência',
      icon: Palette,
      items: [
        {
          label: 'Tema Escuro',
          description: 'Ativar modo escuro para reduzir o cansaço visual',
          icon: isDark ? Moon : Sun,
          action: (
            <Switch 
              checked={isDark} 
              onCheckedChange={setIsDark}
            />
          ),
        },
      ],
    },
    {
      title: 'Notificações',
      icon: Bell,
      items: [
        {
          label: 'Lembretes de Pagamento',
          description: 'Receber notificações sobre vencimentos de faturas',
          icon: Bell,
          action: (
            <Switch 
              checked={notifications} 
              onCheckedChange={setNotifications}
            />
          ),
        },
      ],
    },
    {
      title: 'Conta',
      icon: User,
      items: [
        {
          label: 'Editar Perfil',
          description: 'Alterar nome, email e foto de perfil',
          icon: User,
          action: <Button variant="outline" size="sm">Editar</Button>,
        },
        {
          label: 'Métodos de Pagamento',
          description: 'Gerenciar cartões e contas bancárias',
          icon: CreditCard,
          action: <Button variant="outline" size="sm">Gerenciar</Button>,
        },
      ],
    },
    {
      title: 'Dados',
      icon: Download,
      items: [
        {
          label: 'Exportar Dados',
          description: 'Baixar todos os seus dados em formato CSV',
          icon: Download,
          action: <Button variant="outline" size="sm">Exportar</Button>,
        },
      ],
    },
    {
      title: 'Segurança',
      icon: Shield,
      items: [
        {
          label: 'Alterar Senha',
          description: 'Atualizar sua senha de acesso',
          icon: Shield,
          action: <Button variant="outline" size="sm">Alterar</Button>,
        },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">
          Configurações
        </h1>
        <p className="text-muted-foreground">
          Personalize sua experiência no MAPFLY
        </p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {settingSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sectionIndex * 0.1 }}
            className="bg-card rounded-2xl p-6 shadow-card"
          >
            <div className="flex items-center gap-3 mb-4">
              <section.icon className="w-5 h-5 text-primary" />
              <h3 className="font-display text-lg font-semibold text-card-foreground">
                {section.title}
              </h3>
            </div>

            <div className="space-y-4">
              {section.items.map((item, itemIndex) => (
                <div 
                  key={item.label}
                  className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                  {item.action}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Version Info */}
      <div className="text-center py-4">
        <p className="text-sm text-muted-foreground">
          MAPLY v1.0.0 • Feito com ❤️
          MAPFLY v1.0.0 • Feito com ❤️
        </p>
      </div>
    </div>
  );
}
