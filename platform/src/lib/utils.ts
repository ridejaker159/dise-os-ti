import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, 60);
}

export function formatCurrency(amount: number, currency = 'PEN'): string {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('es-PE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
}

export function formatRelativeDate(date: Date | string): string {
  const now = new Date();
  const d = new Date(date);
  const diff = now.getTime() - d.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return 'Hoy';
  if (days === 1) return 'Ayer';
  if (days < 7) return `Hace ${days} días`;
  if (days < 30) return `Hace ${Math.floor(days / 7)} semanas`;
  return formatDate(date);
}

export function truncate(str: string, length: number): string {
  return str.length > length ? str.substring(0, length) + '...' : str;
}

export const PLAN_LIMITS = {
  FREE: { projects: 1, aiGenerations: 3, templates: ['basic-elegant', 'basic-party'] },
  BASIC: { projects: 5, aiGenerations: 20, templates: ['basic-elegant', 'basic-party', 'standard-modern'] },
  STANDARD: { projects: 20, aiGenerations: 100, templates: ['basic-elegant', 'basic-party', 'standard-modern', 'standard-quince', 'standard-corporate'] },
  PREMIUM: { projects: -1, aiGenerations: -1, templates: ['all'] },
} as const;

export const PLAN_PRICES = {
  FREE: 0,
  BASIC: 25,
  STANDARD: 42,
  PREMIUM: 55,
} as const;

export function canUsePlan(userPlan: string, requiredPlan: string): boolean {
  const order = ['FREE', 'BASIC', 'STANDARD', 'PREMIUM'];
  return order.indexOf(userPlan) >= order.indexOf(requiredPlan);
}
