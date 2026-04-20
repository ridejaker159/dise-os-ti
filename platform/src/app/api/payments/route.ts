import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { createCheckoutSession } from '@/lib/stripe';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

  try {
    const { plan } = await req.json();
    if (!plan || !['BASIC', 'STANDARD', 'PREMIUM'].includes(plan)) {
      return NextResponse.json({ error: 'Plan inválido' }, { status: 400 });
    }

    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    const checkoutSession = await createCheckoutSession(
      session.user.id,
      plan,
      `${appUrl}/dashboard/plans?success=true`,
      `${appUrl}/dashboard/plans?canceled=true`
    );

    return NextResponse.json({ url: checkoutSession.url });
  } catch (err: any) {
    console.error('Payment error:', err);
    return NextResponse.json({ error: 'Error al procesar pago' }, { status: 500 });
  }
}
