import { MedicalServiceRepository } from '../repositories/service.repository';

const repo = new MedicalServiceRepository();

export class MedicalServiceService {
  createService(name: string) {
    return repo.create(name);
  }

  getServices(filters: {
    search?: string;
    sortBy?: 'name';
    order?: 'asc' | 'desc';
  }) {
    return repo.findMany(filters);
  }
}
