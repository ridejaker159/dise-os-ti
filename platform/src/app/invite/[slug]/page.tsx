import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import CardPreview from '@/components/editor/CardPreview';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await db.project.findUnique({ where: { slug: params.slug } });
  if (!project) return { title: 'Invitación no encontrada' };
  const content = project.content as any;
  return {
    title: content?.title || project.title,
    description: content?.message || 'Invitación digital creada con Technological Imperius',
    openGraph: {
      title: content?.title || project.title,
      description: content?.message || 'Invitación digital',
      type: 'website',
    },
  };
}

export default async function InvitePage({ params }: Props) {
  const project = await db.project.findUnique({
    where: { slug: params.slug, status: 'PUBLISHED' },
  });

  if (!project) notFound();

  // Increment views
  await db.project.update({
    where: { id: project.id },
    data: { views: { increment: 1 } },
  });

  const content = project.content as any;

  return (
    <div className="min-h-screen bg-surface-950">
      <div className="mx-auto max-w-lg">
        <CardPreview content={content} template={project.template} fullscreen />
      </div>
    </div>
  );
}
