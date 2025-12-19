import { prisma } from '../utils/prisma';

export class MedicalServiceRepository {
  create(name: string) {
    return prisma.service.create({
      data: { name },
    });
  }

  findMany(params: {
    search?: string;
    sortBy?: 'name';
    order?: 'asc' | 'desc';
  }) {
    const { search, sortBy = 'name', order = 'asc' } = params;

    return prisma.service.findMany({
      where: search
        ? {
            name: {
              contains: search,
              mode: 'insensitive',
            },
          }
        : undefined,

      include: {
        doctors: {
          include: {
            doctor: {
              include: {
                clinics: {
                  include: {
                    clinic: true,
                  },
                },
              },
            },
          },
        },
      },

      orderBy: {
        [sortBy]: order,
      },
    });
  }
}
