import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import StatsCard from '@/components/ui/StatsCard';
import Badge from '@/components/ui/Badge';
import { FolderOpen, Eye, Sparkles, FileText, PlusCircle, ArrowRight } from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils';

export const metadata = { title: 'Dashboard — Technological Imperius' };

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  const userId = session.user.id;

  const [totalProjects, publishedProjects, recentProjects, totalViews] = await Promise.all([
    db.project.count({ where: { userId } }),
    db.project.count({ where: { userId, status: 'PUBLISHED' } }),
    db.project.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      take: 5,
    }),
    db.project.aggregate({ where: { userId }, _sum: { views: true } }),
  ]);

  const aiCount = await db.aIGeneration.count({ where: { userId } });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">
            Hola, {session.user.name} 👋
          </h1>
          <p className="mt-1 text-sm text-surface-500">
            Aquí tienes un resumen de tu actividad.
          </p>
        </div>
        <Link
          href="/dashboard/projects/new"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
        >
          <PlusCircle className="h-4 w-4" />
          Nueva Invitación
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard title="Total Proyectos" value={totalProjects} icon={FolderOpen} />
        <StatsCard title="Publicados" value={publishedProjects} icon={FileText} />
        <StatsCard title="Visitas Totales" value={totalViews._sum.views ?? 0} icon={Eye} />
        <StatsCard title="Generaciones IA" value={aiCount} icon={Sparkles} />
      </div>

      {/* Plan badge */}
      <div className="rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <p className="text-sm font-medium text-surface-700 dark:text-surface-200">Tu plan actual:</p>
            <Badge variant={session.user.plan === 'PREMIUM' ? 'gold' : session.user.plan === 'FREE' ? 'default' : 'brand'}>
              {session.user.plan}
            </Badge>
          </div>
          {session.user.plan !== 'PREMIUM' && (
            <Link href="/dashboard/plans" className="text-sm font-medium text-brand-600 hover:text-brand-700">
              Mejorar plan →
            </Link>
          )}
        </div>
      </div>

      {/* Recent Projects */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-surface-900 dark:text-white">Proyectos Recientes</h2>
          <Link href="/dashboard/projects" className="flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700">
            Ver todos <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        {recentProjects.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-surface-200 p-12 text-center dark:border-surface-700">
            <FileText className="mx-auto h-12 w-12 text-surface-300" />
            <h3 className="mt-4 text-lg font-medium text-surface-700 dark:text-surface-200">Sin proyectos aún</h3>
            <p className="mt-1 text-sm text-surface-500">Crea tu primera invitación digital.</p>
            <Link
              href="/dashboard/projects/new"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
            >
              <PlusCircle className="h-4 w-4" />
              Crear Invitación
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentProjects.map((project) => (
              <Link
                key={project.id}
                href={`/dashboard/projects/${project.id}`}
                className="group rounded-xl border border-surface-200 bg-white p-5 transition-all hover:border-brand-200 hover:shadow-lg dark:border-surface-700 dark:bg-surface-800 dark:hover:border-brand-800"
              >
                <div className="mb-3 flex items-center justify-between">
                  <Badge
                    variant={
                      project.status === 'PUBLISHED' ? 'success' : project.status === 'DRAFT' ? 'warning' : 'default'
                    }
                  >
                    {project.status === 'PUBLISHED' ? 'Publicado' : project.status === 'DRAFT' ? 'Borrador' : 'Archivado'}
                  </Badge>
                  {project.isAIGenerated && (
                    <Sparkles className="h-4 w-4 text-brand-500" />
                  )}
                </div>
                <h3 className="font-medium text-surface-900 group-hover:text-brand-600 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-surface-500">{formatRelativeDate(project.updatedAt)}</p>
                <div className="mt-3 flex items-center gap-3 text-xs text-surface-400">
                  <span className="flex items-center gap-1">
                    <Eye className="h-3 w-3" /> {project.views}
                  </span>
                  <span>{project.template}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
