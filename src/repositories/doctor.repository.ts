import { prisma } from '../utils/prisma';

export class DoctorRepository {
  async create(data: {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    clinicIds: string[];
    serviceIds: string[];
  }) {
    const doctor = await prisma.doctor.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        email: data.email,
      },
    });

    if (data.clinicIds?.length) {
      await prisma.doctorOnClinic.createMany({
        data: data.clinicIds.map((clinicId) => ({
          doctorId: doctor.id,
          clinicId,
        })),
      });
    }

    if (data.serviceIds?.length) {
      await prisma.doctorOnService.createMany({
        data: data.serviceIds.map((serviceId) => ({
          doctorId: doctor.id,
          serviceId,
        })),
      });
    }

    return this.findById(doctor.id);
  }

  findById(id: string) {
    return prisma.doctor.findUnique({
      where: { id },
      include: {
        clinics: {
          include: {
            clinic: true,
          },
        },
        services: {
          include: {
            service: true,
          },
        },
      },
    });
  }

  findMany(params: {
    search?: string;
    clinicId?: string;
    serviceId?: string;
    sortBy?: 'firstName' | 'lastName';
    order?: 'asc' | 'desc';
  }) {
    const {
      search,
      clinicId,
      serviceId,
      sortBy = 'firstName',
      order = 'asc',
    } = params;

    return prisma.doctor.findMany({
      where: {
        ...(search && {
          OR: [
            { firstName: { contains: search, mode: 'insensitive' } },
            { lastName: { contains: search, mode: 'insensitive' } },
            { phone: { contains: search } },
            { email: { contains: search, mode: 'insensitive' } },
          ],
        }),

        ...(clinicId && {
          clinics: {
            some: {
              clinicId,
            },
          },
        }),

        ...(serviceId && {
          services: {
            some: {
              serviceId,
            },
          },
        }),
      },

      include: {
        clinics: {
          include: {
            clinic: true,
          },
        },
        services: {
          include: {
            service: true,
          },
        },
      },

      orderBy: {
        [sortBy]: order,
      },
    });
  }
}

