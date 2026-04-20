'use client';

import { useEffect, useState } from 'react';
import StatsCard from '@/components/ui/StatsCard';
import { BarChart3, Users, FolderOpen, DollarSign, TrendingUp, Sparkles } from 'lucide-react';

interface AnalyticsData {
  totalUsers: number;
  totalProjects: number;
  totalRevenue: number;
  totalViews: number;
  aiGenerations: number;
  newUsersThisMonth: number;
  projectsThisMonth: number;
  usersByPlan: { plan: string; count: number }[];
  revenueByMonth: { month: string; revenue: number }[];
  projectsByCategory: { category: string; count: number }[];
}

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/analytics')
      .then((r) => r.json())
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
      </div>
    );
  }

  if (!data) return <p>Error al cargar datos</p>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">Analítica</h1>
        <p className="mt-1 text-sm text-surface-500">Métricas clave del sistema.</p>
      </div>

      {/* Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard title="Usuarios" value={data.totalUsers} icon={Users} change={`+${data.newUsersThisMonth} este mes`} trend="up" />
        <StatsCard title="Proyectos" value={data.totalProjects} icon={FolderOpen} change={`+${data.projectsThisMonth} este mes`} trend="up" />
        <StatsCard title="Ingresos" value={`S/${data.totalRevenue.toFixed(2)}`} icon={DollarSign} />
        <StatsCard title="Visitas" value={data.totalViews} icon={TrendingUp} />
        <StatsCard title="Generaciones IA" value={data.aiGenerations} icon={Sparkles} />
        <StatsCard title="Categorías activas" value={data.projectsByCategory.length} icon={BarChart3} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Users by Plan Chart */}
        <div className="rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800">
          <h3 className="mb-4 text-sm font-semibold text-surface-700 dark:text-surface-200">Usuarios por Plan</h3>
          <div className="space-y-3">
            {data.usersByPlan.map((item) => {
              const percentage = data.totalUsers > 0 ? (item.count / data.totalUsers) * 100 : 0;
              return (
                <div key={item.plan}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-600 dark:text-surface-300">{item.plan}</span>
                    <span className="font-medium text-surface-900 dark:text-white">{item.count}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-100 dark:bg-surface-700">
                    <div
                      className="h-full rounded-full bg-brand-600 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revenue by Month */}
        <div className="rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800">
          <h3 className="mb-4 text-sm font-semibold text-surface-700 dark:text-surface-200">Ingresos por Mes</h3>
          <div className="space-y-3">
            {data.revenueByMonth.map((item) => {
              const max = Math.max(...data.revenueByMonth.map((i) => i.revenue), 1);
              const percentage = (item.revenue / max) * 100;
              return (
                <div key={item.month}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-surface-600 dark:text-surface-300">{item.month}</span>
                    <span className="font-medium text-surface-900 dark:text-white">S/{item.revenue.toFixed(2)}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-surface-100 dark:bg-surface-700">
                    <div
                      className="h-full rounded-full bg-gold-500 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Projects by Category */}
        <div className="rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800">
          <h3 className="mb-4 text-sm font-semibold text-surface-700 dark:text-surface-200">Proyectos por Categoría</h3>
          <div className="space-y-3">
            {data.projectsByCategory.map((item) => (
              <div key={item.category} className="flex items-center justify-between text-sm">
                <span className="text-surface-600 dark:text-surface-300 capitalize">{item.category}</span>
                <span className="rounded-full bg-surface-100 px-3 py-0.5 font-semibold text-surface-900 dark:bg-surface-700 dark:text-white">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
