import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';
import { generateWithAI } from '@/lib/ai';
import { aiGenerateSchema } from '@/lib/validations';
import { PLAN_LIMITS } from '@/lib/utils';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  try {
    const body = await req.json();
    const { prompt, category, style } = aiGenerateSchema.parse(body);

    // Check AI usage limits
    const plan = session.user.plan;
    const limits = PLAN_LIMITS[plan as keyof typeof PLAN_LIMITS];
    if (limits.aiGenerations !== -1) {
      const thisMonth = new Date();
      thisMonth.setDate(1);
      thisMonth.setHours(0, 0, 0, 0);
      const usageCount = await db.aIGeneration.count({
        where: { userId: session.user.id, createdAt: { gte: thisMonth } },
      });
      if (usageCount >= limits.aiGenerations) {
        return NextResponse.json(
          { error: `Límite de ${limits.aiGenerations} generaciones IA alcanzado este mes. Mejora tu plan.` },
          { status: 403 }
        );
      }
    }

    const result = await generateWithAI({ prompt, category, style });

    // Save generation record
    await db.aIGeneration.create({
      data: {
        userId: session.user.id,
        prompt,
        result: result as any,
        tokens: 0,
      },
    });

    return NextResponse.json(result);
  } catch (err: any) {
    if (err.issues) {
      return NextResponse.json({ error: err.issues[0]?.message || 'Datos inválidos' }, { status: 400 });
    }
    console.error('AI generation error:', err);
    return NextResponse.json({ error: 'Error al generar con IA' }, { status: 500 });
  }
}
