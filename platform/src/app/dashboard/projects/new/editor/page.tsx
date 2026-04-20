'use client';

import { useSearchParams } from 'next/navigation';
import CardEditor from '@/components/editor/CardEditor';
import { Suspense } from 'react';

function EditorContent() {
  const params = useSearchParams();
  const template = params.get('template') || 'basic-elegant';
  const category = params.get('category') || 'wedding';

  return <CardEditor template={template} category={category} />;
}

export default function EditorPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><p>Cargando editor...</p></div>}>
      <EditorContent />
    </Suspense>
  );
}
