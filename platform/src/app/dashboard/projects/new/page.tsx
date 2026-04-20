import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import TemplateSelector from '@/components/editor/TemplateSelector';

export const metadata = { title: 'Nueva Invitación — Technological Imperius' };

export default async function NewProjectPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  const templates = await db.template.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">Crear Nueva Invitación</h1>
        <p className="mt-1 text-sm text-surface-500">Elige una plantilla para empezar a diseñar tu invitación.</p>
      </div>
      <TemplateSelector templates={templates} userPlan={session.user.plan} />
    </div>
  );
}
