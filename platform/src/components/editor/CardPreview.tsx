'use client';

import { formatDate } from '@/lib/utils';

interface CardContent {
  names?: { partner1?: string; partner2?: string; celebrant?: string };
  date?: string;
  time?: string;
  venue?: string;
  address?: string;
  message?: string;
  colors?: { primary?: string; secondary?: string; accent?: string };
  copywriting?: { headline?: string; subheadline?: string; details?: string; closing?: string };
}

interface Props {
  content: CardContent;
  template: string;
  fullscreen?: boolean;
}

export default function CardPreview({ content, template, fullscreen = false }: Props) {
  const primary = content.colors?.primary || '#6366f1';
  const secondary = content.colors?.secondary || '#8b5cf6';
  const accent = content.colors?.accent || '#fbbf24';

  const name1 = content.names?.partner1 || content.names?.celebrant || 'Nombre';
  const name2 = content.names?.partner2;
  const displayName = name2 ? `${name1} & ${name2}` : name1;

  return (
    <div
      className={`${fullscreen ? 'min-h-screen' : 'aspect-[9/16]'} flex flex-col items-center justify-center overflow-hidden text-center`}
      style={{
        background: `linear-gradient(135deg, ${primary}15, ${secondary}10)`,
        fontFamily: 'Inter, sans-serif',
      }}
    >
      {/* Top ornament */}
      <div
        className="mb-6 h-px w-16"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />

      {/* Headline */}
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em]" style={{ color: secondary }}>
        {content.copywriting?.subheadline || 'Te invitamos a'}
      </p>

      {/* Names */}
      <h1
        className="mb-4 text-3xl font-bold leading-tight"
        style={{
          color: primary,
          fontFamily: 'Playfair Display, Georgia, serif',
        }}
      >
        {content.copywriting?.headline || displayName}
      </h1>

      {/* Separator */}
      <div className="mb-4 flex items-center gap-3">
        <div className="h-px w-12" style={{ background: accent }} />
        <div className="h-2 w-2 rotate-45" style={{ background: accent }} />
        <div className="h-px w-12" style={{ background: accent }} />
      </div>

      {/* Message */}
      {content.message && (
        <p className="mb-6 max-w-xs px-8 text-sm leading-relaxed" style={{ color: `${primary}cc` }}>
          {content.message}
        </p>
      )}

      {/* Date & Time */}
      {(content.date || content.time) && (
        <div
          className="mb-4 rounded-xl px-8 py-4"
          style={{ background: `${primary}08`, border: `1px solid ${primary}15` }}
        >
          {content.date && (
            <p className="text-lg font-bold" style={{ color: primary }}>
              {formatDate(content.date)}
            </p>
          )}
          {content.time && (
            <p className="mt-0.5 text-sm" style={{ color: secondary }}>
              {content.time} hrs
            </p>
          )}
        </div>
      )}

      {/* Venue */}
      {content.venue && (
        <div className="mb-2">
          <p className="text-sm font-semibold" style={{ color: primary }}>
            📍 {content.venue}
          </p>
          {content.address && (
            <p className="mt-0.5 text-xs" style={{ color: `${primary}88` }}>
              {content.address}
            </p>
          )}
        </div>
      )}

      {/* Closing */}
      {content.copywriting?.closing && (
        <p className="mt-6 text-xs italic" style={{ color: `${secondary}cc` }}>
          {content.copywriting.closing}
        </p>
      )}

      {/* Bottom ornament */}
      <div
        className="mt-6 h-px w-16"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />

      {/* Branding */}
      <p className="mt-8 text-[10px] tracking-widest" style={{ color: `${primary}40` }}>
        TECHNOLOGICAL IMPERIUS
      </p>
    </div>
  );
}
