import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';

interface Params {
  params: { id: string };
}

// GET /api/projects/[id]
export async function GET(_req: Request, { params }: Params) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  const project = await db.project.findFirst({
    where: { id: params.id, userId: session.user.id },
  });

  if (!project) return NextResponse.json({ error: 'Proyecto no encontrado' }, { status: 404 });
  return NextResponse.json(project);
}

// PATCH /api/projects/[id]
export async function PATCH(req: Request, { params }: Params) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  const existing = await db.project.findFirst({
    where: { id: params.id, userId: session.user.id },
  });
  if (!existing) return NextResponse.json({ error: 'Proyecto no encontrado' }, { status: 404 });

  const body = await req.json();
  const updateData: Record<string, any> = {};

  if (body.title) updateData.title = body.title;
  if (body.template) updateData.template = body.template;
  if (body.category) updateData.category = body.category;
  if (body.content) updateData.content = body.content;
  if (body.customCss !== undefined) updateData.customCss = body.customCss;
  if (body.status) {
    updateData.status = body.status;
    if (body.status === 'PUBLISHED' && !existing.publishedAt) {
      updateData.publishedAt = new Date();
    }
  }

  const project = await db.project.update({
    where: { id: params.id },
    data: updateData,
  });

  return NextResponse.json(project);
}

// DELETE /api/projects/[id]
export async function DELETE(_req: Request, { params }: Params) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  const existing = await db.project.findFirst({
    where: { id: params.id, userId: session.user.id },
  });
  if (!existing) return NextResponse.json({ error: 'Proyecto no encontrado' }, { status: 404 });

  await db.project.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
