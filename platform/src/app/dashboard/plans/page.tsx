import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { PLAN_PRICES, PLAN_LIMITS, formatCurrency } from '@/lib/utils';
import { Check, Zap, Crown, Star } from 'lucide-react';
import PlanCheckoutButton from '@/components/dashboard/PlanCheckoutButton';

export const metadata = { title: 'Planes — Technological Imperius' };

const plans = [
  {
    key: 'FREE',
    name: 'Gratuito',
    icon: Zap,
    color: 'surface',
    features: ['1 invitación', '3 generaciones IA', 'Templates básicos', 'Marca Technological Imperius'],
  },
  {
    key: 'BASIC',
    name: 'Básico',
    icon: Star,
    color: 'brand',
    popular: false,
    features: ['5 invitaciones', '20 generaciones IA', 'Templates básicos + standard', 'Sin marca de agua', 'Soporte por email'],
  },
  {
    key: 'STANDARD',
    name: 'Standard',
    icon: Crown,
    color: 'brand',
    popular: true,
    features: ['20 invitaciones', '100 generaciones IA', 'Todos los templates standard', 'Música de fondo', 'Confirmación WhatsApp', 'Galería de fotos', 'Soporte prioritario'],
  },
  {
    key: 'PREMIUM',
    name: 'Premium',
    icon: Crown,
    color: 'gold',
    features: ['Invitaciones ilimitadas', 'IA ilimitada', 'Todos los templates', 'Animaciones premium', 'Contador regresivo', 'Intro animada', 'Video invitación', 'Soporte VIP 24/7'],
  },
] as const;

export default async function PlansPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  const currentPlan = session.user.plan;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">Elige tu Plan</h1>
        <p className="mt-1 text-sm text-surface-500">Desbloquea todas las funcionalidades para crear invitaciones profesionales.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {plans.map((plan) => {
          const price = PLAN_PRICES[plan.key as keyof typeof PLAN_PRICES];
          const isCurrent = currentPlan === plan.key;
          const isPopular = (plan as any).popular;

          return (
            <div
              key={plan.key}
              className={`relative rounded-2xl border-2 p-6 transition-all ${
                isPopular
                  ? 'border-brand-600 shadow-xl shadow-brand-600/10'
                  : 'border-surface-200 dark:border-surface-700'
              }`}
            >
              {isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-bold text-white">
                  RECOMENDADO
                </div>
              )}

              <div className="mb-4">
                <plan.icon className={`h-8 w-8 ${plan.color === 'gold' ? 'text-gold-500' : 'text-brand-600'}`} />
              </div>

              <h3 className="text-lg font-bold text-surface-900 dark:text-white">{plan.name}</h3>

              <div className="mt-3 mb-6">
                <span className="text-3xl font-bold text-surface-900 dark:text-white">
                  {price === 0 ? 'Gratis' : formatCurrency(price)}
                </span>
                {price > 0 && <span className="text-sm text-surface-500"> /mes</span>}
              </div>

              <ul className="mb-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-surface-600 dark:text-surface-300">
                    <Check className={`mt-0.5 h-4 w-4 flex-shrink-0 ${plan.color === 'gold' ? 'text-gold-500' : 'text-brand-600'}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              {isCurrent ? (
                <div className="rounded-lg border-2 border-brand-600 bg-brand-50 py-2.5 text-center text-sm font-medium text-brand-700 dark:bg-brand-900/20 dark:text-brand-400">
                  Plan actual
                </div>
              ) : plan.key === 'FREE' ? (
                <div className="rounded-lg bg-surface-100 py-2.5 text-center text-sm text-surface-500 dark:bg-surface-800">
                  Incluido
                </div>
              ) : (
                <PlanCheckoutButton plan={plan.key} isPopular={isPopular} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
