'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import CardPreview from './CardPreview';
import { Save, Eye, Send, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

interface CardContent {
  names?: { partner1?: string; partner2?: string; celebrant?: string };
  date?: string;
  time?: string;
  venue?: string;
  address?: string;
  message?: string;
  colors?: { primary?: string; secondary?: string; accent?: string };
  gallery?: string[];
  music?: string | null;
  rsvpEnabled?: boolean;
  copywriting?: { headline?: string; subheadline?: string; details?: string; closing?: string };
}

interface Props {
  projectId?: string;
  template: string;
  category: string;
  initialContent?: CardContent;
  initialTitle?: string;
}

export default function CardEditor({ projectId, template, category, initialContent, initialTitle }: Props) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [title, setTitle] = useState(initialTitle || '');
  const [content, setContent] = useState<CardContent>(
    initialContent || {
      names: {},
      date: '',
      time: '',
      venue: '',
      address: '',
      message: '',
      colors: { primary: '#6366f1', secondary: '#8b5cf6', accent: '#fbbf24' },
      rsvpEnabled: true,
    }
  );

  const updateContent = useCallback((field: string, value: any) => {
    setContent((prev) => ({ ...prev, [field]: value }));
  }, []);

  const updateNested = useCallback((parent: string, field: string, value: any) => {
    setContent((prev) => ({
      ...prev,
      [parent]: { ...(prev as any)[parent], [field]: value },
    }));
  }, []);

  async function handleSave(publish = false) {
    if (!title.trim()) {
      toast.error('El título es requerido');
      return;
    }

    publish ? setPublishing(true) : setSaving(true);

    try {
      const url = projectId ? `/api/projects/${projectId}` : '/api/projects';
      const method = projectId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          template,
          category,
          content,
          status: publish ? 'PUBLISHED' : 'DRAFT',
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error al guardar');
      }

      const data = await res.json();
      toast.success(publish ? '¡Invitación publicada!' : 'Borrador guardado');

      if (!projectId) {
        router.push(`/dashboard/projects/${data.id}/edit`);
      }
      router.refresh();
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
      setPublishing(false);
    }
  }

  const isWedding = category === 'wedding';

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Editor Panel */}
      <div className={`flex-1 space-y-6 p-6 ${showPreview ? 'hidden lg:block' : ''}`}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm text-surface-500 hover:text-surface-700"
          >
            <ArrowLeft className="h-4 w-4" /> Volver
          </button>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowPreview(!showPreview)} className="lg:hidden">
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleSave(false)} loading={saving}>
              <Save className="h-4 w-4" /> Guardar
            </Button>
            <Button size="sm" onClick={() => handleSave(true)} loading={publishing}>
              <Send className="h-4 w-4" /> Publicar
            </Button>
          </div>
        </div>

        {/* Form */}
        <div className="mx-auto max-w-2xl space-y-6">
          <Input
            id="title"
            label="Título del proyecto"
            placeholder="Ej: Boda María & Carlos"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* Names */}
          <fieldset className="space-y-4 rounded-xl border border-surface-200 p-5 dark:border-surface-700">
            <legend className="px-2 text-sm font-semibold text-surface-700 dark:text-surface-200">
              {isWedding ? 'Nombres de la pareja' : 'Nombre del festejado'}
            </legend>
            {isWedding ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  id="partner1"
                  label="Nombre 1"
                  placeholder="María"
                  value={content.names?.partner1 || ''}
                  onChange={(e) => updateNested('names', 'partner1', e.target.value)}
                />
                <Input
                  id="partner2"
                  label="Nombre 2"
                  placeholder="Carlos"
                  value={content.names?.partner2 || ''}
                  onChange={(e) => updateNested('names', 'partner2', e.target.value)}
                />
              </div>
            ) : (
              <Input
                id="celebrant"
                label="Nombre"
                placeholder="Nombre del festejado"
                value={content.names?.celebrant || ''}
                onChange={(e) => updateNested('names', 'celebrant', e.target.value)}
              />
            )}
          </fieldset>

          {/* Date & Time */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="date"
              label="Fecha"
              type="date"
              value={content.date || ''}
              onChange={(e) => updateContent('date', e.target.value)}
            />
            <Input
              id="time"
              label="Hora"
              type="time"
              value={content.time || ''}
              onChange={(e) => updateContent('time', e.target.value)}
            />
          </div>

          {/* Venue */}
          <Input
            id="venue"
            label="Lugar del evento"
            placeholder="Ej: Hacienda Los Robles"
            value={content.venue || ''}
            onChange={(e) => updateContent('venue', e.target.value)}
          />
          <Input
            id="address"
            label="Dirección"
            placeholder="Ej: Av. La Marina 1234, Lima"
            value={content.address || ''}
            onChange={(e) => updateContent('address', e.target.value)}
          />

          {/* Message */}
          <Textarea
            id="message"
            label="Mensaje de invitación"
            placeholder="Escribe un mensaje personal para tus invitados..."
            value={content.message || ''}
            onChange={(e) => updateContent('message', e.target.value)}
            rows={4}
          />

          {/* Colors */}
          <fieldset className="space-y-4 rounded-xl border border-surface-200 p-5 dark:border-surface-700">
            <legend className="px-2 text-sm font-semibold text-surface-700 dark:text-surface-200">Colores</legend>
            <div className="grid grid-cols-3 gap-4">
              {['primary', 'secondary', 'accent'].map((color) => (
                <div key={color}>
                  <label className="mb-1.5 block text-xs font-medium capitalize text-surface-500">{color}</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={(content.colors as any)?.[color] || '#6366f1'}
                      onChange={(e) => updateNested('colors', color, e.target.value)}
                      className="h-10 w-10 cursor-pointer rounded-lg border border-surface-200"
                    />
                    <span className="text-xs text-surface-500">{(content.colors as any)?.[color]}</span>
                  </div>
                </div>
              ))}
            </div>
          </fieldset>

          {/* RSVP */}
          <label className="flex items-center gap-3 rounded-xl border border-surface-200 p-4 dark:border-surface-700">
            <input
              type="checkbox"
              checked={content.rsvpEnabled ?? true}
              onChange={(e) => updateContent('rsvpEnabled', e.target.checked)}
              className="h-4 w-4 rounded border-surface-300 text-brand-600 focus:ring-brand-500"
            />
            <div>
              <span className="text-sm font-medium text-surface-700 dark:text-surface-200">Habilitar confirmación (RSVP)</span>
              <p className="text-xs text-surface-500">Los invitados podrán confirmar su asistencia.</p>
            </div>
          </label>
        </div>
      </div>

      {/* Preview Panel */}
      <div className={`w-full border-l border-surface-200 bg-surface-100 lg:w-[480px] dark:border-surface-700 dark:bg-surface-800/50 ${showPreview ? '' : 'hidden lg:block'}`}>
        <div className="sticky top-0 p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-surface-700 dark:text-surface-200">Vista previa</h3>
            <button
              onClick={() => setShowPreview(false)}
              className="text-sm text-surface-500 hover:text-surface-700 lg:hidden"
            >
              Cerrar
            </button>
          </div>
          <div className="overflow-hidden rounded-2xl border border-surface-200 bg-white shadow-2xl dark:border-surface-700">
            <CardPreview content={content} template={template} />
          </div>
        </div>
      </div>
    </div>
  );
}
