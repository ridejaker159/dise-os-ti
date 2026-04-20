import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email inválido').max(255),
  password: z.string().min(6, 'Mínimo 6 caracteres').max(128),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Mínimo 2 caracteres').max(100).trim(),
  email: z.string().email('Email inválido').max(255).toLowerCase().trim(),
  password: z.string().min(8, 'Mínimo 8 caracteres').max(128),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export const projectSchema = z.object({
  title: z.string().min(1, 'Título requerido').max(200).trim(),
  template: z.string().min(1, 'Template requerido'),
  category: z.string().default('invitation'),
  content: z.object({
    names: z.object({
      partner1: z.string().max(100).optional(),
      partner2: z.string().max(100).optional(),
      celebrant: z.string().max(100).optional(),
    }).optional(),
    date: z.string().optional(),
    time: z.string().optional(),
    venue: z.string().max(200).optional(),
    address: z.string().max(300).optional(),
    message: z.string().max(2000).optional(),
    colors: z.object({
      primary: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
      secondary: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
      accent: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
    }).optional(),
    gallery: z.array(z.string().url()).max(20).optional(),
    music: z.string().url().nullable().optional(),
    rsvpEnabled: z.boolean().optional(),
  }),
});

export const aiGenerateSchema = z.object({
  prompt: z.string().min(5, 'Describe tu evento (mínimo 5 caracteres)').max(500),
  category: z.string().optional(),
  style: z.string().optional(),
});

export const updateProfileSchema = z.object({
  name: z.string().min(2).max(100).trim(),
  phone: z.string().max(20).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8).max(128),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: 'Las contraseñas no coinciden',
  path: ['confirmPassword'],
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type AIGenerateInput = z.infer<typeof aiGenerateSchema>;
