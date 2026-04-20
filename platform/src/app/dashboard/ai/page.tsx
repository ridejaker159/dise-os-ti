'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Textarea from '@/components/ui/Textarea';
import CardPreview from '@/components/editor/CardPreview';
import { Sparkles, Wand2, ArrowRight, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

const SUGGESTIONS = [
  'Boda elegante en jardín al atardecer',
  'Cumpleaños de 15 años estilo princesa',
  'Fiesta de cumpleaños tropical y colorida',
  'Evento corporativo moderno y profesional',
  'Boda íntima minimalista en la playa',
  'Fiesta infantil temática de dinosaurios',
];

export default function AIGeneratorPage() {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  async function handleGenerate() {
    if (prompt.trim().length < 5) {
      toast.error('Describe tu evento con al menos 5 caracteres');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al generar');
      }

      const data = await res.json();
      setResult(data);
      toast.success('¡Invitación generada con IA!');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleUseResult() {
    if (!result) return;
    const params = new URLSearchParams({
      template: result.suggestedTemplate,
      category: 'wedding',
      ai: JSON.stringify(result),
    });
    router.push(`/dashboard/projects/new/editor?${params.toString()}`);
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 shadow-xl shadow-brand-500/25">
          <Sparkles className="h-8 w-8 text-white" />
        </div>
        <h1 className="font-headline text-3xl font-bold text-surface-900 dark:text-white">
          Genera con Inteligencia Artificial
        </h1>
        <p className="mt-2 text-surface-500">
          Describe tu evento y la IA creará el diseño perfecto en segundos.
        </p>
      </div>

      {/* Input */}
      <div className="mx-auto max-w-2xl space-y-4">
        <Textarea
          id="ai-prompt"
          placeholder="Ej: Boda elegante en jardín al atardecer con temática dorada y romántica..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={4}
          className="text-base"
        />

        {/* Suggestions */}
        <div>
          <p className="mb-2 text-xs font-medium text-surface-500">Sugerencias rápidas:</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setPrompt(s)}
                className="rounded-full border border-surface-200 bg-white px-3 py-1 text-xs text-surface-600 transition-colors hover:border-brand-300 hover:text-brand-600 dark:border-surface-700 dark:bg-surface-800 dark:text-surface-300"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-3">
          <Button onClick={handleGenerate} loading={loading} size="lg">
            <Wand2 className="h-5 w-5" />
            Generar Invitación
          </Button>
        </div>
      </div>

      {/* Result */}
      {result && (
        <div className="mx-auto max-w-4xl animate-fade-in space-y-6">
          <div className="text-center">
            <h2 className="text-lg font-semibold text-surface-900 dark:text-white">
              ¡Tu invitación está lista! ✨
            </h2>
            <p className="text-sm text-surface-500">Revisa el resultado y personalízalo a tu gusto.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Details */}
            <div className="space-y-4 rounded-xl border border-surface-200 bg-white p-6 dark:border-surface-700 dark:bg-surface-800">
              <h3 className="font-semibold text-surface-900 dark:text-white">Detalles generados</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-surface-500">Título:</span>
                  <p className="text-surface-900 dark:text-white">{result.title}</p>
                </div>
                <div>
                  <span className="font-medium text-surface-500">Mensaje:</span>
                  <p className="text-surface-900 dark:text-white">{result.message}</p>
                </div>
                <div>
                  <span className="font-medium text-surface-500">Template sugerido:</span>
                  <p className="text-surface-900 dark:text-white">{result.suggestedTemplate}</p>
                </div>
                <div>
                  <span className="font-medium text-surface-500">Colores:</span>
                  <div className="mt-1 flex gap-2">
                    {Object.entries(result.colors || {}).map(([key, color]) => (
                      <div key={key} className="flex items-center gap-1.5">
                        <div className="h-5 w-5 rounded-md border border-surface-200" style={{ background: color as string }} />
                        <span className="text-xs text-surface-500">{key}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="overflow-hidden rounded-xl border border-surface-200 shadow-lg dark:border-surface-700">
              <CardPreview
                content={{
                  message: result.message,
                  colors: result.colors,
                  copywriting: result.copywriting,
                }}
                template={result.suggestedTemplate}
              />
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <Button variant="outline" onClick={() => { setResult(null); handleGenerate(); }}>
              <RefreshCw className="h-4 w-4" /> Regenerar
            </Button>
            <Button onClick={handleUseResult} size="lg">
              Usar esta invitación <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
