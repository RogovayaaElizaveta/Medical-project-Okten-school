// body для створення клініки
export interface CreateClinicDto {
  name: string;
}

// query для списку клінік
export interface GetClinicsQueryDto {
  search?: string;
  doctorId?: string;
  serviceId?: string;
  sort?: 'name';
  order?: 'asc' | 'desc';
}
