import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import StatsCard from '@/components/ui/StatsCard';
import { Users, FolderOpen, DollarSign, TrendingUp, Eye, Sparkles } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export const metadata = { title: 'Admin Panel — Technological Imperius' };

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') redirect('/dashboard');

  const now = new Date();
  const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [
    totalUsers,
    newUsersMonth,
    totalProjects,
    projectsMonth,
    totalRevenue,
    revenueMonth,
    totalViews,
    aiGenerations,
  ] = await Promise.all([
    db.user.count(),
    db.user.count({ where: { createdAt: { gte: thisMonthStart } } }),
    db.project.count(),
    db.project.count({ where: { createdAt: { gte: thisMonthStart } } }),
    db.payment.aggregate({ where: { status: 'COMPLETED' }, _sum: { amount: true } }),
    db.payment.aggregate({ where: { status: 'COMPLETED', createdAt: { gte: thisMonthStart } }, _sum: { amount: true } }),
    db.project.aggregate({ _sum: { views: true } }),
    db.aIGeneration.count(),
  ]);

  const usersByPlan = await db.user.groupBy({
    by: ['plan'],
    _count: { plan: true },
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">Panel Administrativo</h1>
        <p className="mt-1 text-sm text-surface-500">Resumen general del sistema.</p>
      </div>

      {/* Main Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Usuarios Totales"
          value={totalUsers}
          icon={Users}
          change={`+${newUsersMonth} este mes`}
          trend="up"
        />
        <StatsCard
          title="Proyectos"
          value={totalProjects}
          icon={FolderOpen}
          change={`+${projectsMonth} este mes`}
          trend="up"
        />
        <StatsCard
          title="Ingresos Totales"
          value={formatCurrency(totalRevenue._sum.amount || 0)}
          icon={DollarSign}
          change={`${formatCurrency(revenueMonth._sum.amount || 0)} este mes`}
          trend="up"
        />
        <StatsCard
          title="Visitas Totales"
          value={totalViews._sum.views || 0}
          icon={Eye}
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatsCard title="Generaciones IA" value={aiGenerations} icon={Sparkles} />
        <StatsCard title="Nuevos este mes" value={newUsersMonth} icon={TrendingUp} />

        {/* Users by Plan */}
        <div className="rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800">
          <h3 className="mb-4 text-sm font-medium text-surface-500">Usuarios por Plan</h3>
          <div className="space-y-3">
            {usersByPlan.map((item) => (
              <div key={item.plan} className="flex items-center justify-between">
                <span className="text-sm text-surface-700 dark:text-surface-200">{item.plan}</span>
                <span className="rounded-full bg-surface-100 px-3 py-0.5 text-sm font-semibold text-surface-900 dark:bg-surface-700 dark:text-white">
                  {item._count.plan}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
