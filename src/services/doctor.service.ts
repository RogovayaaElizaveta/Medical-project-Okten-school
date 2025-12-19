import { DoctorRepository } from '../repositories/doctor.repository';
import { ApiError } from '../utils/api-error';
import { DoctorResponse } from '../modules/dto/doctor-response.dto';

const repo = new DoctorRepository();

export class DoctorService {
  async createDoctor(data: {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    clinicIds: string[];
    serviceIds: string[];
  }): Promise<DoctorResponse> {
    const doctor = await repo.create(data);

    if (!doctor) {
      throw ApiError.badRequest('Doctor not created');
    }

    return this.mapDoctor(doctor);
  }

  async getDoctors(filters: {
    search?: string;
    clinicId?: string;
    serviceId?: string;
    sortBy?: 'firstName' | 'lastName';
    order?: 'asc' | 'desc';
  }): Promise<DoctorResponse[]> {
    const doctors = await repo.findMany(filters);
    return doctors.map(this.mapDoctor);
  }

  // 🔑 ЄДИНА НОВА РІЧ — mapper
  private mapDoctor(doctor: any): DoctorResponse {
    return {
      id: doctor.id,
      firstName: doctor.firstName,
      lastName: doctor.lastName,
      email: doctor.email,
      phone: doctor.phone,

      clinics: doctor.clinics.map((c: any) => ({
        id: c.clinic.id,
        name: c.clinic.name,
      })),

      services: doctor.services.map((s: any) => ({
        id: s.service.id,
        name: s.service.name,
      })),
    };
  }
}
