import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import CardPreview from '@/components/editor/CardPreview';
import { formatDate, formatRelativeDate } from '@/lib/utils';
import { Pencil, ExternalLink, Eye, Trash2, Copy, ArrowLeft } from 'lucide-react';

export const metadata = { title: 'Detalle del Proyecto — Technological Imperius' };

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  const project = await db.project.findFirst({
    where: { id: params.id, userId: session.user.id },
  });

  if (!project) notFound();

  const appUrl = process.env.APP_URL || 'http://localhost:3000';
  const inviteUrl = `${appUrl}/invite/${project.slug}`;

  return (
    <div className="space-y-6">
      {/* Back */}
      <Link href="/dashboard/projects" className="inline-flex items-center gap-2 text-sm text-surface-500 hover:text-surface-700">
        <ArrowLeft className="h-4 w-4" /> Mis Proyectos
      </Link>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">{project.title}</h1>
            <Badge variant={project.status === 'PUBLISHED' ? 'success' : 'warning'}>
              {project.status === 'PUBLISHED' ? 'Publicado' : 'Borrador'}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-surface-500">
            Creado {formatRelativeDate(project.createdAt)} • Plantilla: {project.template}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href={`/dashboard/projects/${project.id}/edit`}>
            <Button variant="outline" size="sm">
              <Pencil className="h-4 w-4" /> Editar
            </Button>
          </Link>
          {project.status === 'PUBLISHED' && (
            <Link href={`/invite/${project.slug}`} target="_blank">
              <Button size="sm">
                <ExternalLink className="h-4 w-4" /> Ver Invitación
              </Button>
            </Link>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Stats */}
        <div className="space-y-4">
          <div className="rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800">
            <h3 className="mb-4 text-sm font-semibold text-surface-700 dark:text-surface-200">Estadísticas</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-2xl font-bold text-surface-900 dark:text-white">{project.views}</p>
                <p className="text-xs text-surface-500">Visitas</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-surface-900 dark:text-white">
                  {project.publishedAt ? formatDate(project.publishedAt) : '—'}
                </p>
                <p className="text-xs text-surface-500">Publicado</p>
              </div>
            </div>
          </div>

          {/* Link */}
          {project.status === 'PUBLISHED' && (
            <div className="rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800">
              <h3 className="mb-3 text-sm font-semibold text-surface-700 dark:text-surface-200">Enlace de invitación</h3>
              <div className="flex items-center gap-2 rounded-lg bg-surface-50 p-3 dark:bg-surface-900">
                <code className="flex-1 truncate text-xs text-surface-600 dark:text-surface-300">{inviteUrl}</code>
                <button
                  className="rounded-md p-1.5 text-surface-400 hover:bg-surface-200 hover:text-surface-600 dark:hover:bg-surface-800"
                  title="Copiar enlace"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="rounded-xl border border-surface-200 bg-white p-4 dark:border-surface-700 dark:bg-surface-800">
          <h3 className="mb-3 text-sm font-semibold text-surface-700 dark:text-surface-200">Vista previa</h3>
          <div className="overflow-hidden rounded-xl border border-surface-200 dark:border-surface-700">
            <CardPreview content={project.content as any} template={project.template} />
          </div>
        </div>
      </div>
    </div>
  );
}
