import type { Metadata } from 'next';
import { Flame, Users, TrendingUp, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Dashboard | SnS Grills Admin',
  description: 'Panel de control administrativo de SnS Grills Mérida',
};

export default function DashboardPage() {
  const stats = [
    { label: 'Leads Totales', value: '42', icon: Users, change: '+12%', color: 'fire' },
    { label: 'Demos Agendadas', value: '8', icon: Flame, change: '+3', color: 'success' },
    { label: 'Ventas del Mes', value: '$124,500', icon: DollarSign, change: '+18%', color: 'info' },
    { label: 'Tasa de Conversión', value: '24%', icon: TrendingUp, change: '+5%', color: 'warning' },
  ];

  return (
    <div className="space-y-8">
      {/* Header de página */}
      <div>
        <h1 className="font-oswald text-3xl md:text-4xl font-bold text-charcoal-dark mb-2">
          Dashboard
        </h1>
        <p className="font-inter text-earth-stone">
          Bienvenido de vuelta. Aquí tienes un resumen de tu actividad.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} variant="default" padding="lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-${stat.color}-orange/10 text-${stat.color}-orange`}>
                    <Icon size={24} />
                  </div>
                  <span className="font-oswald text-xs font-semibold text-success bg-success/10 px-2 py-1 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <div className="font-oswald text-3xl font-bold text-charcoal-dark mb-1">
                  {stat.value}
                </div>
                <div className="font-inter text-sm text-earth-stone">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Placeholder para gráficos/tablas futuras */}
      <Card variant="default" padding="lg">
        <CardHeader>
          <CardTitle>Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Flame className="w-12 h-12 text-limestone-dark mb-4" />
            <h3 className="font-oswald text-xl font-semibold text-charcoal-dark mb-2">
              Próximamente
            </h3>
            <p className="font-inter text-earth-stone max-w-md">
              Aquí se mostrarán los gráficos de ventas, leads recientes y actividad del sitio.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}