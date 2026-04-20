'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { canUsePlan } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Lock, Check } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  slug: string;
  category: string;
  plan: string;
  thumbnail: string;
  config: any;
}

interface Props {
  templates: Template[];
  userPlan: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  wedding: 'Bodas',
  birthday: 'Cumpleaños',
  quinceanera: 'XV Años',
  corporate: 'Corporativo',
};

export default function TemplateSelector({ templates, userPlan }: Props) {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);
  const [category, setCategory] = useState<string>('all');

  const categories = ['all', ...new Set(templates.map((t) => t.category))];
  const filtered = category === 'all' ? templates : templates.filter((t) => t.category === category);

  function handleSelect(template: Template) {
    if (!canUsePlan(userPlan, template.plan)) return;
    setSelected(template.slug);
  }

  function handleContinue() {
    if (!selected) return;
    router.push(`/dashboard/projects/new/editor?template=${selected}`);
  }

  return (
    <div className="space-y-6">
      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              category === cat
                ? 'bg-brand-600 text-white'
                : 'bg-surface-100 text-surface-600 hover:bg-surface-200 dark:bg-surface-800 dark:text-surface-300'
            }`}
          >
            {cat === 'all' ? 'Todos' : CATEGORY_LABELS[cat] || cat}
          </button>
        ))}
      </div>

      {/* Templates grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((template) => {
          const isLocked = !canUsePlan(userPlan, template.plan);
          const isSelected = selected === template.slug;

          return (
            <button
              key={template.id}
              onClick={() => handleSelect(template)}
              disabled={isLocked}
              className={`group relative rounded-xl border-2 p-1 text-left transition-all ${
                isSelected
                  ? 'border-brand-600 shadow-lg shadow-brand-600/10'
                  : isLocked
                    ? 'cursor-not-allowed border-surface-200 opacity-60 dark:border-surface-700'
                    : 'border-surface-200 hover:border-brand-300 hover:shadow-md dark:border-surface-700'
              }`}
            >
              {/* Thumbnail */}
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-lg"
                style={{
                  background: `linear-gradient(135deg, ${(template.config as any)?.colors?.primary || '#6366f1'}, ${(template.config as any)?.colors?.secondary || '#8b5cf6'})`,
                }}
              >
                <div className="flex h-full items-center justify-center text-white/90">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{template.name}</p>
                    <p className="mt-1 text-sm opacity-80">{CATEGORY_LABELS[template.category] || template.category}</p>
                  </div>
                </div>

                {isLocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <div className="flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-surface-900">
                      <Lock className="h-4 w-4" /> Plan {template.plan}
                    </div>
                  </div>
                )}

                {isSelected && (
                  <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-white">
                    <Check className="h-4 w-4" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-surface-900 dark:text-white">{template.name}</h3>
                  <Badge
                    variant={
                      template.plan === 'PREMIUM' ? 'gold' : template.plan === 'FREE' ? 'default' : 'brand'
                    }
                  >
                    {template.plan}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-surface-500">
                  {((template.config as any)?.sections?.length || 0)} secciones
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Continue */}
      {selected && (
        <div className="sticky bottom-4 flex justify-center">
          <Button onClick={handleContinue} size="lg" className="shadow-2xl">
            Continuar con esta plantilla →
          </Button>
        </div>
      )}
    </div>
  );
}
