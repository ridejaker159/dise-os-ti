import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-04-10',
  typescript: true,
});

export const STRIPE_PLANS = {
  BASIC: {
    name: 'Plan Básico',
    price: 2500, // centavos PEN
    currency: 'pen',
    features: ['5 invitaciones', '20 generaciones IA', 'Templates básicos y standard'],
  },
  STANDARD: {
    name: 'Plan Standard',
    price: 4200,
    currency: 'pen',
    features: ['20 invitaciones', '100 generaciones IA', 'Todos los templates standard', 'Música de fondo', 'Confirmación WhatsApp'],
  },
  PREMIUM: {
    name: 'Plan Premium',
    price: 5500,
    currency: 'pen',
    features: ['Invitaciones ilimitadas', 'IA ilimitada', 'Todos los templates', 'Animaciones premium', 'Contador regresivo', 'Soporte prioritario'],
  },
} as const;

export async function createCheckoutSession(
  userId: string,
  plan: keyof typeof STRIPE_PLANS,
  successUrl: string,
  cancelUrl: string
) {
  const planConfig = STRIPE_PLANS[plan];

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: planConfig.currency,
          product_data: {
            name: planConfig.name,
            description: planConfig.features.join(' • '),
          },
          unit_amount: planConfig.price,
        },
        quantity: 1,
      },
    ],
    metadata: { userId, plan },
    success_url: successUrl,
    cancel_url: cancelUrl,
  });

  return session;
}
