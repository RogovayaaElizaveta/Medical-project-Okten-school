import { prisma } from '../utils/prisma';

export class ClinicRepository {
  create(name: string) {
    return prisma.clinic.create({
      data: { name },
    });
  }

  findMany(params: {
    search?: string;
    doctorId?: string;
    serviceId?: string;
    sortBy?: 'name';
    order?: 'asc' | 'desc';
  }) {
    const {
      search,
      doctorId,
      serviceId,
      sortBy = 'name',
      order = 'asc',
    } = params;

    return prisma.clinic.findMany({
      where: {
        ...(search && {
          name: {
            contains: search,
            mode: 'insensitive',
          },
        }),

        ...(doctorId && {
          doctors: {
            some: {
              doctorId,
            },
          },
        }),

        ...(serviceId && {
          doctors: {
            some: {
              doctor: {
                services: {
                  some: {
                    serviceId,
                  },
                },
              },
            },
          },
        }),
      },

      include: {
        doctors: {
          include: {
            doctor: {
              include: {
                services: {
                  include: {
                    service: true,
                  },
                },
              },
            },
          },
        },
      },

      orderBy: {
        name: order,
      },
    });
  }
}
