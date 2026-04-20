'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  FolderOpen,
  PlusCircle,
  CreditCard,
  Settings,
  LogOut,
  Sparkles,
  Shield,
  Users,
  BarChart3,
  DollarSign,
  ChevronLeft,
  Menu,
} from 'lucide-react';
import { useState } from 'react';

const clientLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/projects', label: 'Mis Proyectos', icon: FolderOpen },
  { href: '/dashboard/projects/new', label: 'Crear Invitación', icon: PlusCircle },
  { href: '/dashboard/ai', label: 'Generar con IA', icon: Sparkles },
  { href: '/dashboard/plans', label: 'Planes', icon: CreditCard },
  { href: '/dashboard/settings', label: 'Configuración', icon: Settings },
];

const adminLinks = [
  { href: '/admin', label: 'Panel Admin', icon: Shield },
  { href: '/admin/users', label: 'Usuarios', icon: Users },
  { href: '/admin/sales', label: 'Ventas', icon: DollarSign },
  { href: '/admin/analytics', label: 'Analítica', icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdmin = session?.user?.role === 'ADMIN';
  const links = isAdmin ? [...clientLinks, { href: '', label: 'divider', icon: Shield }, ...adminLinks] : clientLinks;

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-lg bg-white p-2 shadow-lg lg:hidden dark:bg-surface-800"
        aria-label="Abrir menú"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-surface-200 bg-white transition-all duration-300 dark:border-surface-700 dark:bg-surface-900',
          collapsed ? 'w-[72px]' : 'w-64',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b border-surface-200 px-4 dark:border-surface-700">
          {!collapsed && (
            <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 font-headline text-sm font-bold text-white">
                TI
              </div>
              <span className="font-headline text-sm font-bold text-surface-900 dark:text-white">TECH IMPERIUS</span>
            </Link>
          )}
          <button
            onClick={() => {
              setCollapsed(!collapsed);
              setMobileOpen(false);
            }}
            className="rounded-lg p-1.5 text-surface-400 transition-colors hover:bg-surface-100 dark:hover:bg-surface-800"
            aria-label={collapsed ? 'Expandir' : 'Contraer'}
          >
            <ChevronLeft className={cn('h-4 w-4 transition-transform', collapsed && 'rotate-180')} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3">
          <ul className="space-y-1">
            {links.map((link, i) => {
              if (link.label === 'divider') {
                return <li key={i} className="my-3 border-t border-surface-200 dark:border-surface-700" />;
              }
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-brand-50 text-brand-700 dark:bg-brand-900/20 dark:text-brand-400'
                        : 'text-surface-600 hover:bg-surface-50 hover:text-surface-900 dark:text-surface-400 dark:hover:bg-surface-800 dark:hover:text-white'
                    )}
                    title={link.label}
                  >
                    <link.icon className="h-5 w-5 flex-shrink-0" />
                    {!collapsed && <span>{link.label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* User section */}
        <div className="border-t border-surface-200 p-3 dark:border-surface-700">
          <div className={cn('flex items-center gap-3', collapsed && 'justify-center')}>
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700 dark:bg-brand-900/30 dark:text-brand-400">
              {session?.user?.name?.charAt(0) ?? 'U'}
            </div>
            {!collapsed && (
              <div className="flex-1 truncate">
                <p className="truncate text-sm font-medium text-surface-900 dark:text-white">
                  {session?.user?.name}
                </p>
                <p className="truncate text-xs text-surface-500">{session?.user?.plan}</p>
              </div>
            )}
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className={cn(
              'mt-2 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-surface-500 transition-colors hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/10',
              collapsed && 'justify-center'
            )}
          >
            <LogOut className="h-4 w-4" />
            {!collapsed && <span>Cerrar Sesión</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
