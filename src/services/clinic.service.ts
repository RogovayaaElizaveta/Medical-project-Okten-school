import { ClinicRepository } from '../repositories/clinic.repository';

const repo = new ClinicRepository();

type ClinicWithRelations = Awaited<
  ReturnType<typeof repo.findMany>
>[number];

export class ClinicService {
  async createClinic(name: string) {
    return repo.create(name);
  }

  async getClinics(filters: {
    search?: string;
    doctorId?: string;
    serviceId?: string;
    sortBy?: 'name';
    order?: 'asc' | 'desc';
  }) {
    const clinics: ClinicWithRelations[] = await repo.findMany(filters);

    return clinics.map((clinic) => {
      const servicesMap = new Map<
        string,
        ClinicWithRelations['doctors'][number]['doctor']['services'][number]['service']
      >();

      clinic.doctors.forEach((doctorOnClinic) => {
        doctorOnClinic.doctor.services.forEach((doctorOnService) => {
          servicesMap.set(
            doctorOnService.service.id,
            doctorOnService.service
          );
        });
      });

      return {
        id: clinic.id,
        name: clinic.name,
        createdAt: clinic.createdAt,
        updatedAt: clinic.updatedAt,
        doctors: clinic.doctors,
        services: Array.from(servicesMap.values()),
      };
    });
  }
}

