import 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      image?: string;
      role: 'CLIENT' | 'ADMIN';
      plan: 'FREE' | 'BASIC' | 'STANDARD' | 'PREMIUM';
    };
  }

  interface User {
    role: 'CLIENT' | 'ADMIN';
    plan: 'FREE' | 'BASIC' | 'STANDARD' | 'PREMIUM';
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: 'CLIENT' | 'ADMIN';
    plan: 'FREE' | 'BASIC' | 'STANDARD' | 'PREMIUM';
  }
}

// ─── App Types ───

export interface CardContent {
  names?: {
    partner1?: string;
    partner2?: string;
    celebrant?: string;
  };
  date?: string;
  time?: string;
  venue?: string;
  address?: string;
  message?: string;
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    background?: string;
  };
  fonts?: {
    heading?: string;
    body?: string;
  };
  gallery?: string[];
  music?: string | null;
  rsvpEnabled?: boolean;
  copywriting?: {
    headline?: string;
    subheadline?: string;
    details?: string;
    closing?: string;
  };
}

export interface TemplateConfig {
  colors: Record<string, string>;
  fonts: Record<string, string>;
  layout: string;
  sections: string[];
  animations?: boolean;
}

export interface DashboardStats {
  totalProjects: number;
  publishedProjects: number;
  totalViews: number;
  aiGenerations: number;
}

export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalProjects: number;
  totalRevenue: number;
  newUsersThisMonth: number;
  projectsThisMonth: number;
  revenueByMonth: { month: string; revenue: number }[];
  usersByPlan: { plan: string; count: number }[];
}
