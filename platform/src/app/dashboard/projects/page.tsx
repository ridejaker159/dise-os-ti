import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { PlusCircle, Eye, Sparkles, MoreHorizontal, ExternalLink } from 'lucide-react';
import { formatRelativeDate } from '@/lib/utils';

export const metadata = { title: 'Mis Proyectos — Technological Imperius' };

export default async function ProjectsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  const projects = await db.project.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: 'desc' },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">Mis Proyectos</h1>
          <p className="mt-1 text-sm text-surface-500">{projects.length} invitaciones creadas</p>
        </div>
        <Link
          href="/dashboard/projects/new"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700"
        >
          <PlusCircle className="h-4 w-4" />
          Nueva Invitación
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-surface-200 p-16 text-center dark:border-surface-700">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 dark:bg-brand-900/20">
            <PlusCircle className="h-8 w-8 text-brand-600" />
          </div>
          <h3 className="text-lg font-medium text-surface-700 dark:text-surface-200">Crea tu primera invitación</h3>
          <p className="mt-1 text-sm text-surface-500">Elige una plantilla o genera con IA.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/dashboard/projects/new"
              className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700"
            >
              Elegir plantilla
            </Link>
            <Link
              href="/dashboard/ai"
              className="flex items-center gap-2 rounded-lg border-2 border-surface-200 px-5 py-2.5 text-sm font-medium text-surface-700 hover:bg-surface-50 dark:border-surface-700 dark:text-surface-200"
            >
              <Sparkles className="h-4 w-4" />
              Generar con IA
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group rounded-xl border border-surface-200 bg-white transition-all hover:shadow-lg dark:border-surface-700 dark:bg-surface-800"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-t-xl bg-gradient-to-br from-brand-100 to-brand-50 dark:from-brand-900/30 dark:to-surface-800">
                <div className="flex h-full items-center justify-center">
                  <span className="font-headline text-4xl font-bold text-brand-200 dark:text-brand-800">TI</span>
                </div>
                <div className="absolute right-2 top-2 flex gap-1.5">
                  <Badge
                    variant={project.status === 'PUBLISHED' ? 'success' : project.status === 'DRAFT' ? 'warning' : 'default'}
                  >
                    {project.status === 'PUBLISHED' ? 'Publicado' : project.status === 'DRAFT' ? 'Borrador' : 'Archivado'}
                  </Badge>
                  {project.isAIGenerated && (
                    <Badge variant="brand">IA</Badge>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-medium text-surface-900 dark:text-white">{project.title}</h3>
                <p className="mt-1 text-xs text-surface-500">
                  {project.template} • {formatRelativeDate(project.updatedAt)}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-surface-400">
                    <Eye className="h-3 w-3" /> {project.views} visitas
                  </span>
                  <div className="flex items-center gap-1">
                    {project.status === 'PUBLISHED' && (
                      <Link
                        href={`/invite/${project.slug}`}
                        target="_blank"
                        className="rounded p-1.5 text-surface-400 hover:bg-surface-100 hover:text-brand-600 dark:hover:bg-surface-700"
                        title="Ver invitación"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                    )}
                    <Link
                      href={`/dashboard/projects/${project.id}/edit`}
                      className="rounded p-1.5 text-surface-400 hover:bg-surface-100 hover:text-brand-600 dark:hover:bg-surface-700"
                      title="Editar"
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
