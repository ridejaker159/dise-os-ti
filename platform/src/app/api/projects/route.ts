import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { projectSchema } from '@/lib/validations';
import { generateSlug, PLAN_LIMITS } from '@/lib/utils';
import { nanoid } from 'nanoid';

// GET /api/projects — List user projects
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  const projects = await db.project.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: 'desc' },
  });

  return NextResponse.json(projects);
}

// POST /api/projects — Create new project
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  try {
    const body = await req.json();
    const data = projectSchema.parse(body);

    // Check plan limits
    const plan = session.user.plan;
    const limits = PLAN_LIMITS[plan as keyof typeof PLAN_LIMITS];
    if (limits.projects !== -1) {
      const count = await db.project.count({ where: { userId: session.user.id } });
      if (count >= limits.projects) {
        return NextResponse.json(
          { error: `Has alcanzado el límite de ${limits.projects} proyectos. Mejora tu plan.` },
          { status: 403 }
        );
      }
    }

    const slug = generateSlug(data.title) + '-' + nanoid(6);
    const isPublish = (body as any).status === 'PUBLISHED';

    const project = await db.project.create({
      data: {
        userId: session.user.id,
        title: data.title,
        slug,
        template: data.template,
        category: data.category,
        content: data.content as any,
        status: isPublish ? 'PUBLISHED' : 'DRAFT',
        publishedAt: isPublish ? new Date() : null,
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (err: any) {
    if (err.issues) {
      return NextResponse.json({ error: err.issues[0]?.message || 'Datos inválidos' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
  }
}
