import { prisma } from '../src/utils/prisma';

import bcrypt from 'bcrypt';

async function seed() {
  console.log(' Seeding database...');

  /* =========================
     ADMIN USER
  ========================= */

  const password = await bcrypt.hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@clinic.com' },
    update: {},
    create: {
      email: 'admin@clinic.com',
      password,
      role: 'ADMIN',
    },
  });

  /* =========================
     SERVICES
  ========================= */

  await prisma.service.createMany({
    data: [
      { name: 'Traumatology' },
      { name: 'Therapy' },
      { name: 'Vertebrology' },
      { name: 'Dentistry' },
    ],
    skipDuplicates: true,
  });

  const traumatology = await prisma.service.findUnique({ where: { name: 'Traumatology' } });
  const therapy = await prisma.service.findUnique({ where: { name: 'Therapy' } });
  const vertebrology = await prisma.service.findUnique({ where: { name: 'Vertebrology' } });
  const dentistry = await prisma.service.findUnique({ where: { name: 'Dentistry' } });

  /* =========================
     CLINICS
  ========================= */

  await prisma.clinic.createMany({
    data: [
      { name: 'Kyiv Vertebrology Clinic' },
      { name: 'Kyiv General Clinic' },
      { name: 'Kyiv Dental Clinic' },
    ],
    skipDuplicates: true,
  });

  const vertebroClinic = await prisma.clinic.findUnique({
    where: { name: 'Kyiv Vertebrology Clinic' },
  });

  const generalClinic = await prisma.clinic.findUnique({
    where: { name: 'Kyiv General Clinic' },
  });

  const dentalClinic = await prisma.clinic.findUnique({
    where: { name: 'Kyiv Dental Clinic' },
  });

  /* =========================
     DOCTORS
  ========================= */

  const johnDoe = await prisma.doctor.upsert({
    where: { email: 'john@doctor.com' },
    update: {},
    create: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@doctor.com',
      phone: '+380991112233',
    },
  });

  const janeSmith = await prisma.doctor.upsert({
    where: { email: 'jane@doctor.com' },
    update: {},
    create: {
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@doctor.com',
      phone: '+380992223344',
    },
  });

  /* =========================
     DOCTOR ↔ SERVICES
  ========================= */

  await prisma.doctorOnService.createMany({
    data: [
      // John Doe – вертебролог і терапевт
      { doctorId: johnDoe.id, serviceId: vertebrology!.id },
      { doctorId: johnDoe.id, serviceId: therapy!.id },

      // Jane Smith – стоматолог
      { doctorId: janeSmith.id, serviceId: dentistry!.id },
    ],
    skipDuplicates: true,
  });

  /* =========================
     DOCTOR ↔ CLINICS
  ========================= */

  await prisma.doctorOnClinic.createMany({
    data: [
      // John Doe працює у двох клініках
      { doctorId: johnDoe.id, clinicId: vertebroClinic!.id },
      { doctorId: johnDoe.id, clinicId: generalClinic!.id },

      // Jane Smith працює у стоматологічній клініці
      { doctorId: janeSmith.id, clinicId: dentalClinic!.id },
    ],
    skipDuplicates: true,
  });

  console.log('Seed completed successfully');
}

seed()
  .catch(error => {
    console.error(' Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

