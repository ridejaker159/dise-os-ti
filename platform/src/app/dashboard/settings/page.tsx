'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { User, Mail, Phone, Lock, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const { data: session, update } = useSession();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    name: session?.user?.name || '',
    phone: '',
  });
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  async function handleProfileUpdate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      if (!res.ok) throw new Error('Error al actualizar perfil');
      await update({ name: profile.name });
      toast.success('Perfil actualizado');
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handlePasswordChange(e: React.FormEvent) {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('Las contraseñas no coinciden');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/user/password', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(passwords),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Error');
      }
      toast.success('Contraseña actualizada');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">Configuración</h1>
        <p className="mt-1 text-sm text-surface-500">Gestiona tu perfil y preferencias.</p>
      </div>

      <div className="mx-auto max-w-2xl space-y-6">
        {/* Profile */}
        <Card>
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <h3 className="text-lg font-semibold text-surface-900 dark:text-white">Perfil</h3>

            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">
                {session?.user?.name?.charAt(0) ?? 'U'}
              </div>
              <div>
                <p className="font-medium text-surface-900 dark:text-white">{session?.user?.name}</p>
                <p className="text-sm text-surface-500">{session?.user?.email}</p>
                <Badge variant={session?.user?.plan === 'PREMIUM' ? 'gold' : 'brand'} className="mt-1">
                  Plan {session?.user?.plan}
                </Badge>
              </div>
            </div>

            <Input
              id="name"
              label="Nombre"
              value={profile.name}
              onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
              icon={<User className="h-4 w-4" />}
            />
            <Input
              id="phone"
              label="Teléfono"
              value={profile.phone}
              onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
              icon={<Phone className="h-4 w-4" />}
              placeholder="+51 999 999 999"
            />

            <Button type="submit" loading={loading} size="sm">
              <Save className="h-4 w-4" /> Guardar Cambios
            </Button>
          </form>
        </Card>

        {/* Password */}
        <Card>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <h3 className="text-lg font-semibold text-surface-900 dark:text-white">Cambiar Contraseña</h3>
            <Input
              id="current-password"
              label="Contraseña actual"
              type="password"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords((p) => ({ ...p, currentPassword: e.target.value }))}
              icon={<Lock className="h-4 w-4" />}
              autoComplete="current-password"
            />
            <Input
              id="new-password"
              label="Nueva contraseña"
              type="password"
              value={passwords.newPassword}
              onChange={(e) => setPasswords((p) => ({ ...p, newPassword: e.target.value }))}
              icon={<Lock className="h-4 w-4" />}
              autoComplete="new-password"
            />
            <Input
              id="confirm-password"
              label="Confirmar nueva contraseña"
              type="password"
              value={passwords.confirmPassword}
              onChange={(e) => setPasswords((p) => ({ ...p, confirmPassword: e.target.value }))}
              icon={<Lock className="h-4 w-4" />}
              autoComplete="new-password"
            />
            <Button type="submit" loading={loading} variant="outline" size="sm">
              <Lock className="h-4 w-4" /> Cambiar Contraseña
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
