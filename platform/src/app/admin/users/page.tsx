import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import Badge from '@/components/ui/Badge';
import { formatDate, formatRelativeDate } from '@/lib/utils';

export const metadata = { title: 'Usuarios — Admin — Technological Imperius' };

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') redirect('/dashboard');

  const users = await db.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      plan: true,
      isActive: true,
      createdAt: true,
      _count: { select: { projects: true, payments: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">Usuarios</h1>
          <p className="mt-1 text-sm text-surface-500">{users.length} usuarios registrados</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-surface-200 bg-white dark:border-surface-700 dark:bg-surface-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-surface-200 bg-surface-50 dark:border-surface-700 dark:bg-surface-900">
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Usuario</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Plan</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Rol</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Proyectos</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Pagos</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-surface-500">Registro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 dark:divide-surface-700">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-surface-50 dark:hover:bg-surface-800/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-surface-900 dark:text-white">{user.name}</p>
                        <p className="text-xs text-surface-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={user.plan === 'PREMIUM' ? 'gold' : user.plan === 'FREE' ? 'default' : 'brand'}>
                      {user.plan}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={user.role === 'ADMIN' ? 'danger' : 'default'}>{user.role}</Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-600 dark:text-surface-300">
                    {user._count.projects}
                  </td>
                  <td className="px-6 py-4 text-sm text-surface-600 dark:text-surface-300">
                    {user._count.payments}
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={user.isActive ? 'success' : 'danger'}>
                      {user.isActive ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-xs text-surface-500">{formatRelativeDate(user.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
