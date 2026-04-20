import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect, notFound } from 'next/navigation';
import CardEditor from '@/components/editor/CardEditor';

export const metadata = { title: 'Editar Invitación — Technological Imperius' };

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  const project = await db.project.findFirst({
    where: { id: params.id, userId: session.user.id },
  });

  if (!project) notFound();

  return (
    <CardEditor
      projectId={project.id}
      template={project.template}
      category={project.category}
      initialContent={project.content as any}
      initialTitle={project.title}
    />
  );
}
