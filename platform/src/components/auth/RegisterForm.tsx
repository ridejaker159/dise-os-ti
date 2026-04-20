'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { User, Mail, Lock } from 'lucide-react';

export default function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});

    // Client-side validation
    const newErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) newErrors.name = 'Mínimo 2 caracteres';
    if (!form.email.includes('@')) newErrors.email = 'Email inválido';
    if (form.password.length < 8) newErrors.password = 'Mínimo 8 caracteres';
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Las contraseñas no coinciden';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.toLowerCase().trim(),
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors({ email: data.error || 'Error al registrar' });
        return;
      }

      // Auto-login after register
      const signInRes = await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (signInRes?.ok) {
        router.push('/dashboard');
        router.refresh();
      }
    } catch {
      setErrors({ email: 'Error de conexión' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        id="name"
        label="Nombre completo"
        placeholder="Tu nombre"
        value={form.name}
        onChange={(e) => update('name', e.target.value)}
        error={errors.name}
        icon={<User className="h-4 w-4" />}
        required
        autoComplete="name"
      />

      <Input
        id="reg-email"
        label="Email"
        type="email"
        placeholder="tu@email.com"
        value={form.email}
        onChange={(e) => update('email', e.target.value)}
        error={errors.email}
        icon={<Mail className="h-4 w-4" />}
        required
        autoComplete="email"
      />

      <Input
        id="reg-password"
        label="Contraseña"
        type="password"
        placeholder="Mínimo 8 caracteres"
        value={form.password}
        onChange={(e) => update('password', e.target.value)}
        error={errors.password}
        icon={<Lock className="h-4 w-4" />}
        required
        autoComplete="new-password"
      />

      <Input
        id="reg-confirm"
        label="Confirmar contraseña"
        type="password"
        placeholder="Repite tu contraseña"
        value={form.confirmPassword}
        onChange={(e) => update('confirmPassword', e.target.value)}
        error={errors.confirmPassword}
        icon={<Lock className="h-4 w-4" />}
        required
        autoComplete="new-password"
      />

      <Button type="submit" loading={loading} className="w-full" size="lg">
        Crear Cuenta
      </Button>

      <p className="text-center text-sm text-surface-500">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="font-medium text-brand-600 hover:text-brand-700">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}
