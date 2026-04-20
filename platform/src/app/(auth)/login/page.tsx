import LoginForm from '@/components/auth/LoginForm';

export const metadata = {
  title: 'Iniciar Sesión — Technological Imperius',
};

export default function LoginPage() {
  return (
    <div>
      <div className="mb-8">
        <h2 className="font-headline text-2xl font-bold text-surface-900 dark:text-white">Bienvenido de nuevo</h2>
        <p className="mt-1 text-sm text-surface-500">Ingresa tus credenciales para acceder a tu cuenta.</p>
      </div>
      <LoginForm />
    </div>
  );
}
