import RegisterForm from '@/components/auth/RegisterForm';

export const metadata = {
  title: 'Crear Cuenta — Technological Imperius',
};

export default function RegisterPage() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">Crea tu cuenta</h2>
        <p className="mt-1 text-sm text-surface-500">Empieza a crear invitaciones digitales profesionales hoy.</p>
      </div>
      <RegisterForm />
    </div>
  );
}
