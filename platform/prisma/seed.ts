import { PrismaClient, Plan } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Admin User ───
  const adminPassword = await hash('admin123456', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@techimperius.com' },
    update: {},
    create: {
      email: 'admin@techimperius.com',
      passwordHash: adminPassword,
      name: 'Admin TI',
      role: 'ADMIN',
      plan: 'PREMIUM',
    },
  });
  console.log(`  ✓ Admin: ${admin.email}`);

  // ─── Demo Client ───
  const clientPassword = await hash('demo123456', 12);
  const client = await prisma.user.upsert({
    where: { email: 'demo@techimperius.com' },
    update: {},
    create: {
      email: 'demo@techimperius.com',
      passwordHash: clientPassword,
      name: 'Cliente Demo',
      role: 'CLIENT',
      plan: 'STANDARD',
    },
  });
  console.log(`  ✓ Client: ${client.email}`);

  // ─── Templates ───
  const templates = [
    {
      name: 'Elegante Clásico',
      slug: 'basic-elegant',
      category: 'wedding',
      plan: Plan.BASIC,
      thumbnail: '/templates/basic-elegant.jpg',
      config: {
        colors: { primary: '#1a1a2e', secondary: '#e94560', accent: '#f5c518', bg: '#fefefe' },
        fonts: { heading: 'Playfair Display', body: 'Lato' },
        layout: 'centered',
        sections: ['header', 'details', 'location', 'rsvp'],
      },
    },
    {
      name: 'Moderno Minimalista',
      slug: 'standard-modern',
      category: 'wedding',
      plan: Plan.STANDARD,
      thumbnail: '/templates/standard-modern.jpg',
      config: {
        colors: { primary: '#2d3436', secondary: '#6c5ce7', accent: '#fdcb6e', bg: '#ffffff' },
        fonts: { heading: 'Space Grotesk', body: 'Inter' },
        layout: 'split',
        sections: ['header', 'gallery', 'details', 'countdown', 'location', 'music', 'rsvp'],
      },
    },
    {
      name: 'Premium Cinematográfico',
      slug: 'premium-cinematic',
      category: 'wedding',
      plan: Plan.PREMIUM,
      thumbnail: '/templates/premium-cinematic.jpg',
      config: {
        colors: { primary: '#0a0a0a', secondary: '#c9a84c', accent: '#ffffff', bg: '#0a0a0a' },
        fonts: { heading: 'Cormorant Garamond', body: 'Montserrat' },
        layout: 'fullscreen',
        sections: ['intro', 'header', 'gallery', 'details', 'countdown', 'location', 'music', 'rsvp', 'outro'],
        animations: true,
      },
    },
    {
      name: 'Fiesta Colorida',
      slug: 'basic-party',
      category: 'birthday',
      plan: Plan.BASIC,
      thumbnail: '/templates/basic-party.jpg',
      config: {
        colors: { primary: '#ff6b6b', secondary: '#4ecdc4', accent: '#ffe66d', bg: '#ffffff' },
        fonts: { heading: 'Fredoka One', body: 'Nunito' },
        layout: 'centered',
        sections: ['header', 'details', 'location'],
      },
    },
    {
      name: 'XV Años Elegante',
      slug: 'standard-quince',
      category: 'quinceanera',
      plan: Plan.STANDARD,
      thumbnail: '/templates/standard-quince.jpg',
      config: {
        colors: { primary: '#8e4585', secondary: '#f8b4d9', accent: '#ffd700', bg: '#fff5f9' },
        fonts: { heading: 'Great Vibes', body: 'Raleway' },
        layout: 'elegant',
        sections: ['header', 'gallery', 'details', 'countdown', 'location', 'music', 'rsvp'],
      },
    },
    {
      name: 'Corporativo Profesional',
      slug: 'standard-corporate',
      category: 'corporate',
      plan: Plan.STANDARD,
      thumbnail: '/templates/standard-corporate.jpg',
      config: {
        colors: { primary: '#1e3a5f', secondary: '#4a90d9', accent: '#f0b429', bg: '#f7f9fc' },
        fonts: { heading: 'Poppins', body: 'Open Sans' },
        layout: 'professional',
        sections: ['header', 'details', 'agenda', 'location', 'register'],
      },
    },
  ];

  for (const t of templates) {
    await prisma.template.upsert({
      where: { slug: t.slug },
      update: t,
      create: { ...t, sortOrder: templates.indexOf(t) },
    });
  }
  console.log(`  ✓ ${templates.length} templates seeded`);

  // ─── Demo Project ───
  await prisma.project.upsert({
    where: { slug: 'boda-maria-carlos-2025' },
    update: {},
    create: {
      userId: client.id,
      title: 'Boda María & Carlos',
      slug: 'boda-maria-carlos-2025',
      template: 'standard-modern',
      category: 'wedding',
      status: 'PUBLISHED',
      publishedAt: new Date(),
      content: {
        names: { partner1: 'María', partner2: 'Carlos' },
        date: '2025-12-20',
        time: '18:00',
        venue: 'Hacienda Los Robles',
        address: 'Av. La Marina 1234, Lima',
        message: '¡Nos casamos! Te invitamos a celebrar con nosotros este día tan especial.',
        colors: { primary: '#2d3436', secondary: '#6c5ce7', accent: '#fdcb6e' },
        gallery: [],
        music: null,
        rsvpEnabled: true,
      },
    },
  });
  console.log('  ✓ Demo project seeded');

  console.log('✅ Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
