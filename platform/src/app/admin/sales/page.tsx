import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import Badge from '@/components/ui/Badge';
import StatsCard from '@/components/ui/StatsCard';
import { formatCurrency, formatDate } from '@/lib/utils';
import { DollarSign, CreditCard, TrendingUp, AlertCircle } from 'lucide-react';

export const metadata = { title: 'Ventas — Admin — Technological Imperius' };

export default async function AdminSalesPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') redirect('/dashboard');

  const payments = await db.payment.findMany({
    orderBy: { createdAt: 'desc' },
    include: { user: { select: { name: true, email: true } } },
    take: 50,
  });

  const totals = await db.payment.groupBy({
    by: ['status'],
    _sum: { amount: true },
    _count: true,
  });

  const completed = totals.find((t) => t.status === 'COMPLETED');
  const pending = totals.find((t) => t.status === 'PENDING');

  return (
    <div className="space-y-6">
      <h1 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">Ventas</h1>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatsCard
          title="Ingresos Totales"
          value={formatCurrency(completed?._sum.amount || 0)}
          icon={DollarSign}
          change={`${completed?._count || 0} pagos completados`}
          trend="up"
        />
        <StatsCard
          title="Pendientes"
          value={formatCurrency(pending?._sum.amount || 0)}
          icon={CreditCard}
          change={`${pending?._count || 0} pagos pendientes`}
          trend="neutral"
        />
        <StatsCard
          title="Total Transacciones"
          value={payments.length}
          icon={TrendingUp}
        />
      </div>

      <div className="overflow-hidden rounded-xl border border-surface-200 bg-white dark:border-surface-700 dark:bg-surface-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-200 bg-surface-50 dark:border-surface-700 dark:bg-surface-900">
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Usuario</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Producto</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Monto</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Plan</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 dark:divide-surface-700">
              {payments.map((payment) => (
                <tr key={payment.id} className="hover:bg-surface-50 dark:hover:bg-surface-800/50">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-surface-900 dark:text-white">{payment.user.name}</p>
                    <p className="text-xs text-surface-500">{payment.user.email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-600 dark:text-surface-300">
                    {payment.productType}
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-surface-900 dark:text-white">
                    {formatCurrency(payment.amount, payment.currency)}
                  </td>
                  <td className="px-6 py-4">
                    {payment.plan && <Badge variant="brand">{payment.plan}</Badge>}
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        payment.status === 'COMPLETED' ? 'success'
                        : payment.status === 'PENDING' ? 'warning'
                        : payment.status === 'FAILED' ? 'danger'
                        : 'default'
                      }
                    >
                      {payment.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-xs text-surface-500">{formatDate(payment.createdAt)}</td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <AlertCircle className="mx-auto h-8 w-8 text-surface-300" />
                    <p className="mt-2 text-sm text-surface-500">No hay transacciones aún</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
