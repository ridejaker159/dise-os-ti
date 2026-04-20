import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'No autorizado' }, { status: 403 });
  }

  const now = new Date();
  const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  const [
    totalUsers,
    newUsersThisMonth,
    totalProjects,
    projectsThisMonth,
    revenueAgg,
    viewsAgg,
    aiGenerations,
  ] = await Promise.all([
    db.user.count(),
    db.user.count({ where: { createdAt: { gte: thisMonthStart } } }),
    db.project.count(),
    db.project.count({ where: { createdAt: { gte: thisMonthStart } } }),
    db.payment.aggregate({ where: { status: 'COMPLETED' }, _sum: { amount: true } }),
    db.project.aggregate({ _sum: { views: true } }),
    db.aIGeneration.count(),
  ]);

  // Users by plan
  const usersByPlanRaw = await db.user.groupBy({ by: ['plan'], _count: { plan: true } });
  const usersByPlan = usersByPlanRaw.map((u) => ({ plan: u.plan, count: u._count.plan }));

  // Revenue by month (last 6 months)
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const payments = await db.payment.findMany({
    where: { status: 'COMPLETED', createdAt: { gte: sixMonthsAgo } },
    select: { amount: true, createdAt: true },
  });

  const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const revenueByMonth: { month: string; revenue: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthKey = `${monthNames[d.getMonth()]} ${d.getFullYear()}`;
    const monthPayments = payments.filter(
      (p) => p.createdAt.getMonth() === d.getMonth() && p.createdAt.getFullYear() === d.getFullYear()
    );
    revenueByMonth.push({
      month: monthKey,
      revenue: monthPayments.reduce((sum, p) => sum + p.amount, 0),
    });
  }

  // Projects by category
  const projectsByCatRaw = await db.project.groupBy({ by: ['category'], _count: { category: true } });
  const projectsByCategory = projectsByCatRaw.map((p) => ({
    category: p.category || 'sin categoría',
    count: p._count.category,
  }));

  return NextResponse.json({
    totalUsers,
    newUsersThisMonth,
    totalProjects,
    projectsThisMonth,
    totalRevenue: revenueAgg._sum.amount || 0,
    totalViews: viewsAgg._sum.views || 0,
    aiGenerations,
    usersByPlan,
    revenueByMonth,
    projectsByCategory,
  });
}
