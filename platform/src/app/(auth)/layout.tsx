export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Left side — branding */}
      <div className="hidden w-1/2 bg-gradient-to-br from-brand-950 via-brand-900 to-surface-900 lg:flex lg:flex-col lg:items-center lg:justify-center">
        <div className="px-12 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-600 shadow-2xl shadow-brand-600/30">
            <span className="font-headline text-2xl font-bold text-white">TI</span>
          </div>
          <h1 className="font-headline text-3xl font-bold text-white">
            TECHNOLOGICAL IMPERIUS
          </h1>
          <p className="mt-2 text-lg text-brand-200">Diseños y Sistemas</p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-brand-300/80">
            Crea invitaciones digitales profesionales en minutos con ayuda de inteligencia artificial. Sin código, sin complicaciones.
          </p>
        </div>
      </div>

      {/* Right side — form */}
      <div className="flex flex-1 items-center justify-center bg-surface-50 p-6 dark:bg-surface-900">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
