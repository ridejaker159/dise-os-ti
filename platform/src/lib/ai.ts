import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface AIGenerationRequest {
  prompt: string;
  category?: string;
  style?: string;
}

export interface AIGenerationResult {
  title: string;
  message: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  sections: string[];
  suggestedTemplate: string;
  copywriting: {
    headline: string;
    subheadline: string;
    details: string;
    closing: string;
  };
  animations: string[];
}

const SYSTEM_PROMPT = `Eres un diseñador experto de invitaciones digitales para "Technological Imperius".
Tu trabajo es generar contenido creativo y profesional para tarjetas de invitación.

Responde SIEMPRE en formato JSON válido con esta estructura exacta:
{
  "title": "Título sugerido para la tarjeta",
  "message": "Mensaje principal de la invitación",
  "colors": {
    "primary": "#hexcolor",
    "secondary": "#hexcolor",
    "accent": "#hexcolor",
    "background": "#hexcolor"
  },
  "fonts": {
    "heading": "Nombre de fuente Google",
    "body": "Nombre de fuente Google"
  },
  "sections": ["lista", "de", "secciones", "sugeridas"],
  "suggestedTemplate": "slug-de-template",
  "copywriting": {
    "headline": "Título impactante",
    "subheadline": "Subtítulo elegante",
    "details": "Texto para la sección de detalles",
    "closing": "Frase de cierre emotiva"
  },
  "animations": ["fadeIn", "slideUp", "parallax"]
}

Adapta colores, fuentes y estilo según la categoría del evento (boda, cumpleaños, XV años, corporativo, etc.).
Los colores deben ser armoniosos y profesionales.
Las fuentes deben estar disponibles en Google Fonts.
Los templates disponibles son: basic-elegant, standard-modern, premium-cinematic, basic-party, standard-quince, standard-corporate.`;

export async function generateWithAI(
  request: AIGenerationRequest
): Promise<AIGenerationResult> {
  const userPrompt = `Genera una invitación digital para: "${request.prompt}"
${request.category ? `Categoría: ${request.category}` : ''}
${request.style ? `Estilo deseado: ${request.style}` : ''}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.8,
      max_tokens: 1000,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) throw new Error('No response from AI');

    const result = JSON.parse(content) as AIGenerationResult;
    return result;
  } catch {
    // Fallback: template-based generation when API unavailable
    return generateFallback(request);
  }
}

function generateFallback(request: AIGenerationRequest): AIGenerationResult {
  const prompt = request.prompt.toLowerCase();

  const isWedding = /boda|matrimonio|casamos|wedding/i.test(prompt);
  const isBirthday = /cumpleaños|birthday|fiesta/i.test(prompt);
  const isQuince = /15|quince|xv/i.test(prompt);
  const isCorporate = /empresa|corporativo|conferencia|corporate/i.test(prompt);

  if (isWedding) {
    return {
      title: 'Nuestra Boda',
      message: 'Con la bendición de Dios y nuestras familias, tenemos el honor de invitarte a celebrar nuestra unión.',
      colors: { primary: '#2d3436', secondary: '#6c5ce7', accent: '#fdcb6e', background: '#ffffff' },
      fonts: { heading: 'Playfair Display', body: 'Lato' },
      sections: ['header', 'gallery', 'details', 'countdown', 'location', 'rsvp'],
      suggestedTemplate: 'standard-modern',
      copywriting: {
        headline: 'Nos Casamos',
        subheadline: 'Y queremos celebrarlo contigo',
        details: 'Acompáñanos en esta celebración llena de amor y alegría.',
        closing: 'Tu presencia es el mejor regalo.',
      },
      animations: ['fadeIn', 'slideUp'],
    };
  }

  if (isQuince) {
    return {
      title: 'Mis XV Años',
      message: 'Hoy dejo atrás mi niñez para convertirme en toda una señorita. Ven a celebrar conmigo.',
      colors: { primary: '#8e4585', secondary: '#f8b4d9', accent: '#ffd700', background: '#fff5f9' },
      fonts: { heading: 'Great Vibes', body: 'Raleway' },
      sections: ['header', 'gallery', 'details', 'countdown', 'location', 'music', 'rsvp'],
      suggestedTemplate: 'standard-quince',
      copywriting: {
        headline: 'Mis XV Años',
        subheadline: 'Una noche mágica para recordar',
        details: 'Te invito a compartir conmigo este momento tan especial.',
        closing: '¡Te espero para bailar toda la noche!',
      },
      animations: ['fadeIn', 'slideUp', 'sparkle'],
    };
  }

  if (isCorporate) {
    return {
      title: 'Evento Corporativo',
      message: 'Le extendemos una cordial invitación a nuestro evento empresarial.',
      colors: { primary: '#1e3a5f', secondary: '#4a90d9', accent: '#f0b429', background: '#f7f9fc' },
      fonts: { heading: 'Poppins', body: 'Open Sans' },
      sections: ['header', 'details', 'agenda', 'location', 'register'],
      suggestedTemplate: 'standard-corporate',
      copywriting: {
        headline: 'Evento Especial',
        subheadline: 'Innovación y Networking',
        details: 'Un espacio para conectar, aprender y crecer juntos.',
        closing: 'Confirme su asistencia.',
      },
      animations: ['fadeIn'],
    };
  }

  // Birthday / default
  return {
    title: isBirthday ? '¡Fiesta de Cumpleaños!' : 'Evento Especial',
    message: isBirthday
      ? '¡Estás invitado a la mejor fiesta del año! Ven a celebrar conmigo.'
      : 'Te invitamos a un evento muy especial. Tu presencia hará la diferencia.',
    colors: { primary: '#ff6b6b', secondary: '#4ecdc4', accent: '#ffe66d', background: '#ffffff' },
    fonts: { heading: 'Fredoka One', body: 'Nunito' },
    sections: ['header', 'details', 'location', 'rsvp'],
    suggestedTemplate: 'basic-party',
    copywriting: {
      headline: isBirthday ? '¡Celebremos Juntos!' : '¡Estás Invitado!',
      subheadline: 'Una fiesta que no te puedes perder',
      details: 'Prepárate para una celebración inolvidable llena de diversión.',
      closing: '¡Te esperamos con los brazos abiertos!',
    },
    animations: ['fadeIn', 'bounce', 'confetti'],
  };
}

export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 4);
}
